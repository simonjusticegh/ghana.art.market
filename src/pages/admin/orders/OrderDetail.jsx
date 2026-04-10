import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../../../lib/supabase';
import toast from 'react-hot-toast';

const STATUSES = ['confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
const statusColor = {
  confirmed: '#1565c0', processing: '#e65100', shipped: '#4527a0',
  out_for_delivery: '#00695c', delivered: '#27ae60', cancelled: '#c62828',
};
const STATUS_LABELS = {
  confirmed: 'Confirmed', processing: 'Processing', shipped: 'Shipped',
  out_for_delivery: 'Out for Delivery', delivered: 'Delivered', cancelled: 'Cancelled',
};

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder]     = useState(null);
  const [items, setItems]     = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [note, setNote]       = useState('');

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      const [{ data: o }, { data: it }, { data: hist }] = await Promise.all([
        supabase.from('orders').select('*, customers(name, email, phone, country)').eq('id', id).single(),
        supabase.from('order_items').select('*, products(name, artisans(name))').eq('order_id', id),
        supabase.from('order_status_history').select('*').eq('order_id', id).order('created_at', { ascending: true }),
      ]);
      setOrder(o);
      setItems(it || []);
      setHistory(hist || []);
      setLoading(false);
    };
    fetch_();
  }, [id]);

  const advanceStatus = async () => {
    const idx = STATUSES.indexOf(order.status);
    if (idx >= STATUSES.length - 1) return;
    const next = STATUSES[idx + 1];
    setSaving(true);
    const [{ error: e1 }, { error: e2 }] = await Promise.all([
      supabase.from('orders').update({ status: next, updated_at: new Date().toISOString() }).eq('id', id),
      supabase.from('order_status_history').insert([{
        order_id: id,
        status: next,
        note: note || `Status updated to ${STATUS_LABELS[next]}.`,
        created_at: new Date().toISOString(),
      }]),
    ]);
    setSaving(false);
    if (e1 || e2) { toast.error('Failed to update status'); return; }
    toast.success(`Order marked as ${STATUS_LABELS[next]}`);
    setOrder(o => ({ ...o, status: next }));
    setHistory(h => [...h, { status: next, note: note || `Status updated to ${STATUS_LABELS[next]}.`, created_at: new Date().toISOString() }]);
    setNote('');
  };

  if (loading) return <p style={{ padding: 40, textAlign: 'center', color: '#aaa' }}>Loading…</p>;
  if (!order)  return <p style={{ padding: 40, textAlign: 'center', color: '#c00' }}>Order not found.</p>;

  const o = order;
  const color = statusColor[o.status] || '#888';

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <Link to="/admin/orders" style={{ fontSize: 13, color: '#FFD700', textDecoration: 'none', fontWeight: 600 }}>← Back to Orders</Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>{o.order_number || o.id.slice(0, 8).toUpperCase()}</h2>
        <span style={{ fontSize: 13, fontWeight: 700, background: color + '22', color, padding: '6px 16px', borderRadius: 20 }}>
          {STATUS_LABELS[o.status] || o.status}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <div>
          {/* Customer */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Customer</h3>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700 }}>
                {(o.customers?.name || 'G').charAt(0)}
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700 }}>{o.customers?.name || '—'}</p>
                <p style={{ fontSize: 12, color: '#666' }}>{o.customers?.email}{o.customers?.phone ? ` · ${o.customers.phone}` : ''}</p>
                <p style={{ fontSize: 12, color: '#666' }}>{o.shipping_address || o.customers?.country || '—'}</p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Items</h3>
            {items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{item.products?.name || item.name}</p>
                  <p style={{ fontSize: 12, color: '#888' }}>
                    {item.products?.artisans?.name && `Artisan: ${item.products.artisans.name} · `}Qty: {item.quantity}
                  </p>
                </div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#2b4a2b' }}>${Number(item.quantity * item.unit_price).toFixed(2)}</p>
              </div>
            ))}
            <div style={{ marginTop: 14, paddingTop: 10 }}>
              {[['Subtotal', o.subtotal], ['Shipping', o.shipping_cost], ['Tax', o.tax]].map(([l, v]) => v != null && (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#666', marginBottom: 4 }}>
                  <span>{l}</span><span>${Number(v).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, color: '#1a1a2e', borderTop: '1px solid #eee', paddingTop: 8, marginTop: 6 }}>
                <span>Total</span><span>${Number(o.total).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Order Timeline</h3>
            {history.length === 0 ? <p style={{ fontSize: 13, color: '#aaa' }}>No history yet.</p> : (
              <div style={{ position: 'relative', paddingLeft: 28 }}>
                <div style={{ position: 'absolute', left: 10, top: 0, bottom: 0, width: 2, background: '#f0f0f0' }} />
                {history.map((h, i) => (
                  <div key={i} style={{ position: 'relative', marginBottom: 18 }}>
                    <div style={{ position: 'absolute', left: -24, top: 2, width: 14, height: 14, borderRadius: '50%', background: statusColor[h.status] || '#2b4a2b', border: '2px solid #fff', boxShadow: '0 0 0 2px ' + (statusColor[h.status] || '#2b4a2b') }} />
                    <p style={{ fontSize: 13, fontWeight: 700, color: statusColor[h.status] || '#333', textTransform: 'capitalize' }}>{(STATUS_LABELS[h.status] || h.status)}</p>
                    <p style={{ fontSize: 12, color: '#555', marginTop: 2 }}>{h.note}</p>
                    <p style={{ fontSize: 11, color: '#bbb', marginTop: 2 }}>{new Date(h.created_at).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Order Info</h3>
            {[
              ['Order ID', o.order_number || o.id.slice(0, 8).toUpperCase()],
              ['Date', new Date(o.created_at).toLocaleDateString()],
              ['Payment', o.payment_method || '—'],
              ['Tracking', o.tracking_number || '—'],
            ].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0', borderBottom: '1px solid #f5f5f5' }}>
                <span style={{ color: '#888' }}>{l}</span>
                <span style={{ fontWeight: 600, color: '#1a1a2e' }}>{v}</span>
              </div>
            ))}
          </div>

          {o.status !== 'delivered' && o.status !== 'cancelled' && (
            <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Update Status</h3>
              <p style={{ fontSize: 12, color: '#888', marginBottom: 10 }}>
                Next: <strong>{STATUS_LABELS[STATUSES[STATUSES.indexOf(o.status) + 1]] || '—'}</strong>
              </p>
              <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Optional note…" rows={3}
                style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '8px 10px', fontSize: 12, resize: 'none', fontFamily: 'inherit', marginBottom: 10, boxSizing: 'border-box', outline: 'none' }} />
              <button onClick={advanceStatus} disabled={saving}
                style={{ width: '100%', background: saving ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '10px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer' }}>
                {saving ? 'Saving…' : 'Advance Status'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
