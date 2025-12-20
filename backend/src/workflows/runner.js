import { triggerWorkflow } from './order-batch.js';

export function startWorkflowRunner() {
  console.log('🔄 Starting workflow runner (checks every 10 seconds)');
  
  const checkInterval = setInterval(async () => {
    try {
      await triggerWorkflow();
    } catch (error) {
      console.error('[Workflow Runner] Error:', error);
    }
  }, 10000);

  process.on('SIGINT', () => {
    clearInterval(checkInterval);
    console.log('🛑 Workflow runner stopped');
  });

  process.on('SIGTERM', () => {
    clearInterval(checkInterval);
    console.log('🛑 Workflow runner stopped');
  });
}



