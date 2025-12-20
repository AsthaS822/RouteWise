import { Database } from '../db/schema.js';

function optimizeRoute(addresses) {
  const indexed = addresses.map((addr, idx) => ({ addr, idx }));
  indexed.sort((a, b) => a.addr.length - b.addr.length);
  return indexed.map(item => item.idx);
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const createContext = () => ({
  log: (message) => console.log(`[Workflow] ${new Date().toISOString()}: ${message}`),
  sleep,
});

export async function runOrderBatchWorkflow(ctx = createContext()) {
  const db = new Database(process.env.DATABASE_URL);
  const ORDER_THRESHOLD = 10;

  ctx.log('Starting order batch workflow');

  let pendingOrders = await db.getPendingOrders();
  
  while (pendingOrders.length < ORDER_THRESHOLD) {
    ctx.log(`Waiting for orders: ${pendingOrders.length}/${ORDER_THRESHOLD}`);
    
    await ctx.sleep(30000);
    
    pendingOrders = await db.getPendingOrders();
  }

  ctx.log(`Threshold reached! Processing ${pendingOrders.length} orders`);

  const driver = await db.getAvailableDriver();
  
  if (!driver) {
    ctx.log('No available driver, waiting...');
    await ctx.sleep(60000);
    throw new Error('No driver available');
  }

  ctx.log(`Assigning to driver: ${driver.name}`);

  const addresses = pendingOrders.map(o => o.address);
  const routeOrder = optimizeRoute(addresses);
  
  ctx.log(`Optimized route order: ${routeOrder.join(' -> ')}`);

  const orderIds = pendingOrders.map(o => o.id);
  const orderedRoute = routeOrder.map(idx => orderIds[idx]);
  
  await db.assignOrdersToDriver(
    orderedRoute,
    driver.id,
    routeOrder.map((_, i) => i + 1)
  );

  ctx.log(`Assigned ${orderIds.length} orders to driver ${driver.name}`);

  for (let i = 0; i < orderedRoute.length; i++) {
    await ctx.sleep(5000);
    await db.markOrderDelivered(orderedRoute[i]);
    ctx.log(`Delivered order ${i + 1}/${orderedRoute.length}`);
  }

  await db.freeDriver(driver.id);
  ctx.log('Driver freed, workflow complete');

  return {
    success: true,
    ordersProcessed: orderIds.length,
    driverId: driver.id,
  };
}

let workflowRunning = false;
let workflowPromise = null;

export async function triggerWorkflow() {
  if (workflowRunning) {
    console.log('[Workflow] Already running, skipping trigger');
    return;
  }

  const db = new Database(process.env.DATABASE_URL);
  const pendingOrders = await db.getPendingOrders();
  
  if (pendingOrders.length === 0) {
    return;
  }

  workflowRunning = true;
  
  workflowPromise = runOrderBatchWorkflow()
    .then((result) => {
      console.log('[Workflow] Completed:', result);
      return result;
    })
    .catch((error) => {
      console.error('[Workflow] Error:', error);
      throw error;
    })
    .finally(() => {
      workflowRunning = false;
      workflowPromise = null;
    });

  return workflowPromise;
}



