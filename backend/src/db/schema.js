import { Pool } from 'pg';

export class Database {
  constructor(connectionString) {
    this.pool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
    });
  }

  async init() {
    console.log('Initializing database schema...');
    // 1️⃣ Create drivers table FIRST
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS drivers (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'free',
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // 2️⃣ Create orders table AFTER drivers
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        address TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT NOW(),
        driver_id UUID REFERENCES drivers(id),
        route_order INTEGER
      );
    `);

    // 3️⃣ Create indexes
    await this.pool.query(`
      CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
      CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
    `);

    // 4️⃣ Seed drivers if empty
    const driverCount = await this.pool.query('SELECT COUNT(*) FROM drivers');
    if (parseInt(driverCount.rows[0].count) === 0) {
      await this.pool.query(`
        INSERT INTO drivers (name, status) VALUES
        ('Driver 1', 'free'),
        ('Driver 2', 'free'),
        ('Driver 3', 'free');
      `);
    }
  }

  async createOrder(address) {
    const result = await this.pool.query(
      'INSERT INTO orders (address) VALUES ($1) RETURNING *',
      [address]
    );
    return result.rows[0];
  }

  async getPendingOrders() {
    const result = await this.pool.query(
      "SELECT * FROM orders WHERE status = 'pending' ORDER BY created_at ASC"
    );
    return result.rows;
  }

  async getOrdersByStatus(status) {
    const result = await this.pool.query(
      'SELECT * FROM orders WHERE status = $1 ORDER BY created_at DESC',
      [status]
    );
    return result.rows;
  }

  async getAllOrders() {
    const result = await this.pool.query(
      'SELECT * FROM orders ORDER BY created_at DESC'
    );
    return result.rows;
  }

  async getOrderById(id) {
    const result = await this.pool.query(
      'SELECT * FROM orders WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async assignOrdersToDriver(orderIds, driverId, routeOrder) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');

      await client.query(
        "UPDATE drivers SET status = 'busy' WHERE id = $1",
        [driverId]
      );

      for (let i = 0; i < orderIds.length; i++) {
        await client.query(
          "UPDATE orders SET driver_id = $1, route_order = $2, status = 'assigned' WHERE id = $3",
          [driverId, routeOrder[i], orderIds[i]]
        );
      }

      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async getAvailableDriver() {
    const result = await this.pool.query(
      "SELECT * FROM drivers WHERE status = 'free' LIMIT 1"
    );
    return result.rows[0] || null;
  }

  async markOrderDelivered(orderId) {
    await this.pool.query(
      "UPDATE orders SET status = 'delivered' WHERE id = $1",
      [orderId]
    );
  }

  async freeDriver(driverId) {
    await this.pool.query(
      "UPDATE drivers SET status = 'free' WHERE id = $1",
      [driverId]
    );
  }

  async getAllDrivers() {
    const result = await this.pool.query(
      'SELECT * FROM drivers ORDER BY created_at ASC'
    );
    return result.rows;
  }
}

