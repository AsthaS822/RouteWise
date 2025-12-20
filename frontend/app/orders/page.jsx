'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchOrders = async () => {
    try {
      const url = filter === 'all' 
        ? `${API_URL}/orders`
        : `${API_URL}/orders?status=${filter}`;
      
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch orders');
      
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, [filter]);

  const getStatusBadge = (status) => {
    const className = `status-badge status-${status}`;
    return <span className={className}>{status.toUpperCase()}</span>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const assignedCount = orders.filter(o => o.status === 'assigned').length;
  const deliveredCount = orders.filter(o => o.status === 'delivered').length;

  return (
    <div className="container">
      <nav className="nav">
        <ul>
          <li><Link href="/">Place Order</Link></li>
          <li><Link href="/orders">Orders</Link></li>
          <li><Link href="/status">Status</Link></li>
        </ul>
      </nav>

      <div className="card">
        <h1 style={{ marginBottom: '1rem', color: '#333' }}>📦 Orders</h1>

        <div className="stats">
          <div className="stat-card">
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>
          <div className="stat-card">
            <h3>{assignedCount}</h3>
            <p>Assigned</p>
          </div>
          <div className="stat-card">
            <h3>{deliveredCount}</h3>
            <p>Delivered</p>
          </div>
          <div className="stat-card">
            <h3>{orders.length}</h3>
            <p>Total</p>
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ marginRight: '1rem', fontWeight: 500 }}>Filter:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '2px solid #e0e0e0' }}
          >
            <option value="all">All Orders</option>
            <option value="pending">Pending</option>
            <option value="assigned">Assigned</option>
            <option value="delivered">Delivered</option>
          </select>
          <button
            onClick={fetchOrders}
            className="btn"
            style={{ marginLeft: '1rem' }}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>
            No orders found. <Link href="/" style={{ color: '#667eea' }}>Place your first order</Link>
          </p>
        ) : (
          <div className="order-list">
            {orders.map((order) => (
              <div key={order.id} className="order-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                  <h3>Order #{order.id.slice(0, 8)}</h3>
                  {getStatusBadge(order.status)}
                </div>
                <p><strong>Address:</strong> {order.address}</p>
                <p><strong>Created:</strong> {formatDate(order.created_at)}</p>
                {order.route_order && (
                  <p><strong>Route Order:</strong> #{order.route_order}</p>
                )}
                {order.driver_id && (
                  <p><strong>Driver ID:</strong> {order.driver_id.slice(0, 8)}...</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}



