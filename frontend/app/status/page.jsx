'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function StatusPage() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/status`);
      if (!response.ok) throw new Error('Failed to fetch status');
      
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      console.error('Error fetching status:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (status) => {
    const className = `status-badge status-${status}`;
    return <span className={className}>{status.toUpperCase()}</span>;
  };

  const progress = status ? (status.pendingCount / status.threshold) * 100 : 0;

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
        <h1 style={{ marginBottom: '1rem', color: '#333' }}>📊 Workflow Status</h1>

        {loading ? (
          <p>Loading status...</p>
        ) : !status ? (
          <p>Failed to load status</p>
        ) : (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', color: '#333' }}>Order Batching</h2>
                {getStatusBadge(status.status)}
              </div>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                {status.pendingCount} / {status.threshold} orders collected
              </p>
              <div style={{ 
                width: '100%', 
                height: '30px', 
                background: '#e0e0e0', 
                borderRadius: '15px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${Math.min(progress, 100)}%`,
                  height: '100%',
                  background: progress >= 100 ? '#d1e7dd' : '#667eea',
                  transition: 'width 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '0.875rem'
                }}>
                  {status.pendingCount >= status.threshold ? 'Ready!' : `${status.pendingCount}/${status.threshold}`}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#333', marginBottom: '1rem' }}>System Stats</h2>
              <div className="stats">
                <div className="stat-card">
                  <h3>{status.pendingCount}</h3>
                  <p>Pending Orders</p>
                </div>
                <div className="stat-card">
                  <h3>{status.totalOrders}</h3>
                  <p>Total Orders</p>
                </div>
                <div className="stat-card">
                  <h3>{status.drivers.filter(d => d.status === 'free').length}</h3>
                  <p>Available Drivers</p>
                </div>
                <div className="stat-card">
                  <h3>{status.drivers.filter(d => d.status === 'busy').length}</h3>
                  <p>Busy Drivers</p>
                </div>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '1.25rem', color: '#333', marginBottom: '1rem' }}>Drivers</h2>
              <div className="order-list">
                {status.drivers.map((driver) => (
                  <div key={driver.id} className="order-item">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h3 style={{ marginBottom: '0.25rem' }}>{driver.name}</h3>
                        <p style={{ color: '#666', fontSize: '0.875rem' }}>ID: {driver.id.slice(0, 8)}...</p>
                      </div>
                      {getStatusBadge(driver.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0f0f0', borderRadius: '8px' }}>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Workflow State:</h3>
              <p style={{ color: '#666' }}>
                {status.status === 'waiting' 
                  ? `⏳ Waiting for ${status.threshold - status.pendingCount} more orders before processing...`
                  : '✅ Threshold reached! Workflow will process orders and optimize route.'}
              </p>
            </div>

            <button onClick={fetchStatus} className="btn" style={{ marginTop: '1rem' }}>
              Refresh Status
            </button>
          </>
        )}
      </div>
    </div>
  );
}



