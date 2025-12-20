import { Router } from 'express';
import { Database } from '../db/schema.js';
import { triggerWorkflow } from '../workflows/order-batch.js';

export function createRoutes(db) {
  const router = Router();

  router.post('/orders', async (req, res) => {
    try {
      const { address } = req.body;
      
      if (!address || typeof address !== 'string') {
        return res.status(400).json({ error: 'Address is required' });
      }

      const order = await db.createOrder(address);
      
      triggerWorkflow().catch(console.error);

      res.status(201).json(order);
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ error: 'Failed to create order' });
    }
  });

  router.get('/orders', async (req, res) => {
    try {
      const { status } = req.query;
      
      let orders;
      if (status && typeof status === 'string') {
        orders = await db.getOrdersByStatus(status);
      } else {
        orders = await db.getAllOrders();
      }

      res.json(orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      res.status(500).json({ error: 'Failed to fetch orders' });
    }
  });

  router.get('/orders/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const order = await db.getOrderById(id);

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      res.json(order);
    } catch (error) {
      console.error('Error fetching order:', error);
      res.status(500).json({ error: 'Failed to fetch order' });
    }
  });

  router.get('/status', async (req, res) => {
    try {
      const pendingOrders = await db.getPendingOrders();
      const allOrders = await db.getAllOrders();
      const drivers = await db.getAllDrivers();

      res.json({
        pendingCount: pendingOrders.length,
        totalOrders: allOrders.length,
        threshold: 10,
        status: pendingOrders.length >= 10 ? 'ready' : 'waiting',
        drivers: drivers.map(d => ({
          id: d.id,
          name: d.name,
          status: d.status,
        })),
      });
    } catch (error) {
      console.error('Error fetching status:', error);
      res.status(500).json({ error: 'Failed to fetch status' });
    }
  });

  router.get('/drivers', async (req, res) => {
    try {
      const drivers = await db.getAllDrivers();
      res.json(drivers);
    } catch (error) {
      console.error('Error fetching drivers:', error);
      res.status(500).json({ error: 'Failed to fetch drivers' });
    }
  });

  return router;
}



