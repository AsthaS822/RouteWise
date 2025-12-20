'use client';

import { useState } from 'react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function Home() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!address.trim()) {
      setMessage({ type: 'error', text: 'Please enter an address' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ address: address.trim() }),
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const order = await response.json();
      setMessage({ type: 'success', text: `Order created! ID: ${order.id.slice(0, 8)}...` });
      setAddress('');
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to create order. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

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
        <h1 style={{ marginBottom: '1rem', color: '#333' }}>🚚 Eco-Route</h1>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Place a delivery order. The system will batch orders and optimize routes for fuel efficiency.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="address" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
            Delivery Address
          </label>
          <input
            id="address"
            type="text"
            className="input"
            placeholder="e.g., 123 Main St, City, State 12345"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={loading}
          />

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>

        {message && (
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem',
              borderRadius: '8px',
              background: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
              color: message.type === 'success' ? '#0f5132' : '#842029',
            }}
          >
            {message.text}
          </div>
        )}

        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0f0f0', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>How it works:</h3>
          <ul style={{ paddingLeft: '1.5rem', color: '#666' }}>
            <li>Orders are collected until we reach 10 pending orders</li>
            <li>The system optimizes the delivery route for fuel efficiency</li>
            <li>A driver is automatically assigned</li>
            <li>Delivery progress is tracked in real-time</li>
          </ul>
        </div>
      </div>
    </div>
  );
}



