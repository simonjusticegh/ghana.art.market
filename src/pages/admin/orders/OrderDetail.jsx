import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const ORDER = {
  id: 'ORD-1039', customer: 'Yuki Tanaka', email: 'yuki.t@docomo.jp', phone: '+81 3 1234 5678',
  address: '2-5-1 Minato, Tokyo, Japan 107-0051', country: 'Japan',
  date: '2026-04-06', payment: 'Credit Card', tracking: 'GHA-2026-XK91',
  status: 'shipped',
  items: [
    { name: 'Krobo Bead Necklace', artisan: 'Abena Osei', qty: 2, price: 87.5, total: 175 },
  ],
  subtotal: 175, shipping: 28, tax: 18, total: 221,
  history: [
    { status: 'confirmed', date: '2026-04-06 09:14', note: 'Order placed and payment confirmed.' },
    { status: 'processing', date: '2026-04-06 11:30', note: 'Artisan notified. Item being prepared.' },
    { status: 'shipped', date: '2026-04-07 15:00', note: 'Package handed to DHL. Tracking: GHA-2026-XK91' },
  ],
};

const STATUSES = ['confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
const statusColor = { confirmed: '#1565c0', processing: '#e65100', shipped: '#4527a0', out_for_delivery: '#00695c', delivered: '#27ae60' };

export default function OrderDetail() {
  const { id } = useParams();
  const [status, setStatus] = useState(ORDER.status);
  const [history, setHistory] = useState(ORDER.history);
  const [note, setNote] = useState('');

  const updateStatus = () => {
    const idx = STATUSES.indexOf(status);
    if (idx < STATUSES.length - 1) {
      const next = STATUSES[idx + 1];
      setStatus(next);
      setHistory([...history, { status: next, date: new Date().toLocaleString(), note: note || `Status updated to ${next}.` }]);
      setNote('');
    }
  };

  const o = ORDER;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <Link to="/admin/orders" style={{ fontSize: 13, color: '#FFD700', textDecoration: 'none', fontWeight: 600 }}>← Back to Orders</Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>{o.id}</h2>
        <span style={{ fontSize: 13, fontWeight: 700, background: (statusColor[status] || '#aaa') + '22', color: statusColor[status] || '#aaa', padding: '6px 16px', borderRadius: 20 }}>
          {status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <div>
          {/* Customer Info */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Customer</h3>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700 }}>{o.customer.charAt(0)}</div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700 }}>{o.customer}</p>
                <p style={{ fontSize: 12, color: '#666' }}>{o.email} · {o.phone}</p>
                <p style={{ fontSize: 12, color: '#666' }}>{o.address}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Items</h3>
            {o.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</p>
                  <p style={{ fontSize: 12, color: '#888' }}>Artisan: {item.artisan} · Qty: {item.qty}</p>
                </div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#2b4a2b' }}>${item.total}</p>
              </div>
            ))}
            <div style={{ marginTop: 14, paddingTop: 10 }}>
              {[['Subtotal', o.subtotal], ['Shipping', o.shipping], ['Tax', o.tax]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#666', marginBottom: 4 }}>
                  <span>{l}</span><span>${v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, color: '#1a1a2e', borderTop: '1px solid #eee', paddingTop: 8, marginTop: 6 }}>
                <span>Total</span><span>${o.total}</span>
              </div>
            </div>
          </div>

          {/* Status History */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Order Timeline</h3>
            <div style={{ position: 'relative', paddingLeft: 28 }}>
              <div style={{ position: 'absolute', left: 10, top: 0, bottom: 0, width: 2, background: '#f0f0f0' }} />
              {history.map((h, i) => (
                <div key={i} style={{ position: 'relative', marginBottom: 18 }}>
                  <div style={{ position: 'absolute', left: -24, top: 2, width: 14, height: 14, borderRadius: '50%', background: statusColor[h.status] || '#2b4a2b', border: '2px solid #fff', boxShadow: '0 0 0 2px ' + (statusColor[h.status] || '#2b4a2b') }} />
                  <p style={{ fontSize: 13, fontWeight: 700, color: statusColor[h.status] || '#333', textTransform: 'capitalize' }}>{h.status.replace(/_/g, ' ')}</p>
                  <p style={{ fontSize: 12, color: '#555', marginTop: 2 }}>{h.note}</p>
                  <p style={{ fontSize: 11, color: '#bbb', marginTop: 2 }}>{h.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Order Info</h3>
            {[['Order ID', o.id], ['Date', new Date(o.date).toLocaleDateString()], ['Payment', o.payment], ['Tracking', o.tracking]].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0', borderBottom: '1px solid #f5f5f5' }}>
                <span style={{ color: '#888' }}>{l}</span>
                <span style={{ fontWeight: 600, color: '#1a1a2e' }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Update Status */}
          {status !== 'delivered' && (
            <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Update Status</h3>
              <p style={{ fontSize: 12, color: '#888', marginBottom: 10 }}>
                Next: <strong>{STATUSES[STATUSES.indexOf(status) + 1]?.replace(/_/g, ' ')}</strong>
              </p>
              <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Optional note…" rows={3}
                style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '8px 10px', fontSize: 12, resize: 'none', fontFamily: 'inherit', marginBottom: 10, boxSizing: 'border-box' }} />
              <button onClick={updateStatus} style={{ width: '100%', background: '#2b4a2b', color: '#fff', border: 'none', padding: '10px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Advance Status
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
