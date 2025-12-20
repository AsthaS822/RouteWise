export default {
  workflows: {
    'order-batch': {
      entrypoint: './workflows/order-batch.js',
      timeout: 3600,
      retries: 3,
    },
  },
  database: {
    url: process.env.DATABASE_URL,
  },
};



