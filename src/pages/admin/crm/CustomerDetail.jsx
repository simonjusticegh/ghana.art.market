import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const CUSTOMER = {
  _id: 'C001', name: 'Priya Mehta', email: 'priya.m@outlook.com', phone: '+44 7911 123456',
  country: 'United Kingdom', address: '22 Baker Street, London, W1U 3BW',
  totalOrders: 6, totalSpent: 1240, status: 'vip', joinedAt: '2024-10-03',
  orders: [
    { id: 'ORD-1001', date: '2026-04-05', items: 'Kente Cloth, Brass Figurine', total: 530, status: 'delivered' },
    { id: 'ORD-0887', date: '2026-02-14', items: 'Adinkra Panel', total: 85, status: 'delivered' },
    { id: 'ORD-0742', date: '2025-12-20', items: 'Akuaba Doll', total: 195, status: 'delivered' },
  ],
  communications: [
    { date: '2026-04-06', type: 'email', subject: 'Order Confirmation – ORD-1001', note: 'Automated confirmation sent.' },
    { date: '2026-04-08', type: 'support', subject: 'Query: Shipping Delay', note: 'Customer asked about ETA. Responded within 2 hours — package was en route.' },
    { date: '2026-02-15', type: 'email', subject: 'Order Delivered – ORD-0887', note: 'Delivery confirmation sent automatically.' },
  ],
  feedback: [
    { date: '2026-04-07', rating: 5, product: 'Kente Cloth', comment: 'Absolutely stunning piece. Perfect packaging and fast delivery.' },
    { date: '2025-12-25', rating: 5, product: 'Akuaba Doll', comment: 'Third purchase from Ghana Art Market. Always top quality.' },
  ],
};

export default function CustomerDetail() {
  const { id } = useParams();
  const [noteText, setNoteText] = useState('');
  const [notes, setNotes] = useState(CUSTOMER.communications);
  const c = CUSTOMER; // in real app: fetch by id

  const addNote = () => {
    if (!noteText.trim()) return;
    setNotes([{ date: new Date().toISOString().split('T')[0], type: 'note', subject: 'Internal Note', note: noteText }, ...notes]);
    setNoteText('');
  };

  const statusColor = { delivered: '#27ae60', processing: '#3498db', shipped: '#9b59b6' };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <Link to="/admin/crm/customers" style={{ fontSize: 13, color: '#FFD700', textDecoration: 'none', fontWeight: 600 }}>← Back to Customers</Link>
      </div>

      {/* Profile header */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 24, marginBottom: 20, display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700 }}>{c.name.charAt(0)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>{c.name}</h2>
            <span style={{ background: '#fff8e1', color: '#f57f17', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>VIP</span>
          </div>
          <p style={{ fontSize: 13, color: '#666' }}>{c.email} · {c.phone}</p>
          <p style={{ fontSize: 13, color: '#666' }}>{c.address}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, textAlign: 'center' }}>
          {[['Total Orders', c.totalOrders], ['Total Spent', '$' + c.totalSpent], ['Member Since', new Date(c.joinedAt).toLocaleDateString()]].map(([l, v]) => (
            <div key={l}>
              <p style={{ fontSize: 18, fontWeight: 700, color: '#1a1a2e' }}>{v}</p>
              <p style={{ fontSize: 11, color: '#999' }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Order History */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Order History</h3>
          {c.orders.map(o => (
            <div key={o.id} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1a1a2e' }}>{o.id}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#2b4a2b' }}>${o.total}</span>
              </div>
              <p style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>{o.items}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: '#999' }}>{new Date(o.date).toLocaleDateString()}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: statusColor[o.status] || '#888', textTransform: 'capitalize' }}>{o.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Feedback */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Customer Feedback</h3>
          {c.feedback.map((f, i) => (
            <div key={i} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 4 }}>
                {[1,2,3,4,5].map(s => <span key={s} style={{ color: s <= f.rating ? '#a08c5b' : '#ddd', fontSize: 14 }}>★</span>)}
                <span style={{ fontSize: 12, color: '#999', marginLeft: 6 }}>{f.product}</span>
              </div>
              <p style={{ fontSize: 13, color: '#333', fontStyle: 'italic' }}>"{f.comment}"</p>
              <p style={{ fontSize: 11, color: '#bbb', marginTop: 4 }}>{new Date(f.date).toLocaleDateString()}</p>
            </div>
          ))}
        </div>

        {/* Communication Log */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 20, gridColumn: '1 / -1' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Communication Records</h3>
          <div style={{ marginBottom: 16, display: 'flex', gap: 10 }}>
            <textarea value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Add internal note about this customer…"
              rows={2} style={{ flex: 1, border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13, resize: 'none', fontFamily: 'inherit' }} />
            <button onClick={addNote} style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '0 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Add Note</button>
          </div>
          <div>
            {notes.map((n, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid #f5f5f5' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: n.type === 'email' ? '#e3f2fd' : n.type === 'support' ? '#fce4ec' : '#f3e5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>
                  {n.type === 'email' ? '📧' : n.type === 'support' ? '🎧' : '📝'}
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{n.subject}</p>
                  <p style={{ fontSize: 12, color: '#666', marginTop: 2 }}>{n.note}</p>
                  <p style={{ fontSize: 11, color: '#bbb', marginTop: 3 }}>{new Date(n.date).toLocaleDateString()} · {n.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
