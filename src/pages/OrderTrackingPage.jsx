import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const STATUS_STEPS = [
  { key: 'confirmed', label: 'Order Confirmed', icon: '✓', desc: 'Your order has been received and payment confirmed.' },
  { key: 'processing', label: 'Processing', icon: '🔧', desc: 'The artisan is preparing your item for shipment.' },
  { key: 'shipped', label: 'Shipped', icon: '📦', desc: 'Your order is on its way to the shipping carrier.' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: '🚚', desc: 'Your package is with the delivery courier.' },
  { key: 'delivered', label: 'Delivered', icon: '🏠', desc: 'Your order has been delivered successfully.' },
];

export default function OrderTrackingPage() {
  const { id } = useParams();
  const { orders } = useSelector(s => s.orders);
  const [searchId, setSearchId] = useState(id || '');
  const [searched, setSearched] = useState(!!id);

  const order = orders.find(o => o._id === searchId);

  const currentStepIndex = order
    ? STATUS_STEPS.findIndex(s => s.key === order.status)
    : -1;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Track Your Order</h1>
      <p style={{ color: '#666', fontSize: 14, marginBottom: 32 }}>Enter your order ID to get real-time status updates.</p>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, marginBottom: 40 }}>
        <input
          value={searchId}
          onChange={e => setSearchId(e.target.value)}
          placeholder="Order ID (e.g. ORD-1234567890)"
          style={{ flex: 1, border: '1px solid #ddd', borderRadius: 3, padding: '12px 14px', fontSize: 14, outline: 'none', background: '#fafafa' }}
        />
        <button type="submit" style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 3, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', cursor: 'pointer' }}>
          TRACK
        </button>
      </form>

      {searched && !order && (
        <div style={{ background: '#fff5f5', border: '1px solid #fcc', borderRadius: 4, padding: 20, textAlign: 'center' }}>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#c00', marginBottom: 8 }}>Order not found</p>
          <p style={{ fontSize: 13, color: '#666' }}>Please check your order ID and try again. You can find it in your confirmation email or <Link to="/dashboard" style={{ color: '#a08c5b', fontWeight: 600 }}>dashboard</Link>.</p>
        </div>
      )}

      {order && (
        <>
          {/* Order Header */}
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 24, marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <div>
                <p style={{ fontSize: 12, color: '#999', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>Order ID</p>
                <p style={{ fontSize: 15, fontWeight: 700 }}>{order._id}</p>
              </div>
              <div>
                <p style={{ fontSize: 12, color: '#999', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>Tracking Number</p>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#2b4a2b' }}>{order.trackingNumber}</p>
              </div>
              <div>
                <p style={{ fontSize: 12, color: '#999', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>Order Date</p>
                <p style={{ fontSize: 15, fontWeight: 700 }}>{new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
              <div>
                <p style={{ fontSize: 12, color: '#999', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>Total</p>
                <p style={{ fontSize: 15, fontWeight: 700 }}>${order.totalPrice}</p>
              </div>
            </div>

            {/* Current status badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: order.status === 'delivered' ? '#f0f9f0' : '#f9f7f0', border: `1px solid ${order.status === 'delivered' ? '#3ed660' : '#a08c5b'}`, borderRadius: 20, padding: '6px 14px' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: order.status === 'delivered' ? '#3ed660' : '#a08c5b', display: 'inline-block' }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: order.status === 'delivered' ? '#1a5c1a' : '#7a6840', textTransform: 'capitalize' }}>
                {STATUS_STEPS.find(s => s.key === order.status)?.label || order.status}
              </span>
            </div>
          </div>

          {/* Progress Timeline */}
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 15, fontWeight: 900, marginBottom: 28, letterSpacing: '0.04em' }}>Shipment Progress</h2>
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{ position: 'absolute', left: 19, top: 0, bottom: 0, width: 2, background: '#e5e5e5' }} />
              <div style={{ position: 'absolute', left: 19, top: 0, width: 2, background: '#2b4a2b', height: `${Math.max(0, currentStepIndex) * (100 / (STATUS_STEPS.length - 1))}%`, transition: 'height 0.5s' }} />

              {STATUS_STEPS.map((s, i) => {
                const done = i <= currentStepIndex;
                const current = i === currentStepIndex;
                const historyEntry = order.statusHistory?.find(h => h.status === s.key);
                return (
                  <div key={s.key} style={{ display: 'flex', gap: 20, marginBottom: i < STATUS_STEPS.length - 1 ? 32 : 0, position: 'relative' }}>
                    {/* Circle */}
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: done ? '#2b4a2b' : '#f0f0f0', border: current ? '3px solid #2b4a2b' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: done ? 14 : 16, flexShrink: 0, zIndex: 1, color: done ? '#fff' : '#bbb', boxShadow: current ? '0 0 0 4px rgba(43,74,43,0.15)' : 'none' }}>
                      {done ? (i < currentStepIndex ? '✓' : s.icon) : s.icon}
                    </div>
                    <div style={{ paddingTop: 8 }}>
                      <p style={{ fontSize: 14, fontWeight: current ? 700 : 600, color: done ? '#1a1a1a' : '#aaa' }}>{s.label}</p>
                      <p style={{ fontSize: 12, color: done ? '#666' : '#ccc', marginTop: 3 }}>{s.desc}</p>
                      {historyEntry?.date && (
                        <p style={{ fontSize: 11, color: '#a08c5b', marginTop: 4, fontWeight: 600 }}>
                          {new Date(historyEntry.date).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Items */}
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 24, marginBottom: 24 }}>
            <h2 style={{ fontSize: 15, fontWeight: 900, marginBottom: 16 }}>Items in this Order</h2>
            {order.orderItems.map(item => (
              <div key={item.product} style={{ display: 'flex', gap: 14, borderBottom: '1px solid rgba(0,0,0,0.06)', paddingBottom: 12, marginBottom: 12 }}>
                <img src={item.image} alt={item.name} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 3 }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</p>
                  <p style={{ fontSize: 12, color: '#999', marginTop: 3 }}>Qty: {item.quantity}</p>
                </div>
                <p style={{ fontWeight: 700, fontSize: 14 }}>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          {/* Delivery Address */}
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 24 }}>
            <h2 style={{ fontSize: 15, fontWeight: 900, marginBottom: 12 }}>Delivery Address</h2>
            <p style={{ fontSize: 14, fontWeight: 600 }}>{order.shippingAddress.fullName}</p>
            <p style={{ fontSize: 13, color: '#666', marginTop: 4 }}>{order.shippingAddress.address}</p>
            <p style={{ fontSize: 13, color: '#666' }}>{order.shippingAddress.city}, {order.shippingAddress.country} {order.shippingAddress.postalCode}</p>
            <p style={{ fontSize: 13, color: '#666' }}>{order.shippingAddress.phone}</p>
          </div>
        </>
      )}

      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <Link to="/dashboard" style={{ color: '#a08c5b', fontSize: 13, fontWeight: 700 }}>← Back to Dashboard</Link>
      </div>
    </div>
  );
}
