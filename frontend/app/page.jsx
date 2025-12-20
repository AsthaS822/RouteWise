'use client';

import { useState } from 'react';
import Link from 'next/link';
const API_URL = 'https://routewise-production-30e7.up.railway.app/api'; 


export default function Home() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!address.trim()) {
      setMessage({ type: 'error', text: 'Please enter a delivery address' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: address.trim() }),
      });

      if (!response.ok) throw new Error('Failed to create order');

      const order = await response.json();
      setMessage({ 
        type: 'success', 
        text: `Order Created successfully. ID: ${order.id.slice(0, 8)}` 
      });
      setAddress('');
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Connection failed. Please verify the backend server is running.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <nav className="nav">
        <ul>
          <li><Link href="/">Place Order</Link></li>
          <li><Link href="/orders">View Orders</Link></li>
          <li><Link href="/status">System Status</Link></li>
        </ul>
      </nav>

      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ marginBottom: '0.5rem', color: '#1e293b', fontSize: '2.2rem' }}>
            RouteWise
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
            Intelligent Batching and Route Optimization
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label 
            htmlFor="address" 
            style={{ display: 'block', marginBottom: '0.6rem', fontWeight: 600, color: '#444' }}
          >
            Delivery Destination
          </label>
          <input
            id="address"
            type="text"
            className="input"
            style={{ marginBottom: '1.5rem' }}
            placeholder="Enter street address, city, and zip"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={loading}
          />

          <button type="submit" className="btn-glow" disabled={loading}>
            {loading ? 'Initializing Workflow...' : 'Confirm Order'}
          </button>
        </form>

        {message && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            borderRadius: '10px',
            textAlign: 'center',
            fontWeight: '600',
            background: message.type === 'success' ? '#ecfdf5' : '#fef2f2',
            color: message.type === 'success' ? '#065f46' : '#991b1b',
            border: `1px solid ${message.type === 'success' ? '#10b981' : '#ef4444'}`,
          }}>
            {message.text}
          </div>
        )}

        <div style={{ 
          marginTop: '2.5rem', 
          padding: '1.2rem', 
          background: '#f8fafc', 
          borderRadius: '12px', 
          border: '1px solid #e2e8f0' 
        }}>
          <h3 style={{ marginBottom: '0.8rem', fontSize: '1.1rem', color: '#1e293b' }}>
            System Logic:
          </h3>
          <ul style={{ paddingLeft: '1.2rem', color: '#475569', fontSize: '0.95rem', lineHeight: '1.6' }}>
            <li><strong>Data Ingestion:</strong> Orders are captured via REST endpoints and persisted to PostgreSQL.</li>
            <li><strong>Workflow Trigger:</strong> Motia monitors the batch count against a configurable threshold.</li>
            <li><strong>Optimization:</strong> Background jobs calculate the most efficient route sequence.</li>
            <li><strong>Assignment:</strong> Available drivers are automatically synchronized with the processed batch.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}