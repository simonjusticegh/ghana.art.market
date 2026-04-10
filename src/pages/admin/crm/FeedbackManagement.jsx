import { useState } from 'react';

const FEEDBACK = [
  { id: 'F001', customer: 'Priya Mehta', email: 'priya.m@outlook.com', product: 'Hand-Woven Kente Cloth', rating: 5, comment: 'Absolutely stunning. Perfect packaging and fast delivery. Will definitely order again.', date: '2026-04-07', status: 'published', category: 'product' },
  { id: 'F002', customer: 'James Fletcher', email: 'j.fletcher@rogers.ca', product: 'Adinkra Symbol Panel', rating: 5, comment: 'Museum-quality piece. The certificate of origin is a wonderful touch.', date: '2026-04-08', status: 'published', category: 'product' },
  { id: 'F003', customer: 'Sarah Kofi', email: 'sarah.kofi@gmail.com', product: 'Shipping Experience', rating: 4, comment: 'Package arrived safely but took a few days longer than expected. Item itself is gorgeous.', date: '2026-04-02', status: 'published', category: 'shipping' },
  { id: 'F004', customer: 'Marco Rossi', email: 'marco.rossi@mail.it', product: 'Lost-Wax Brass Figurine', rating: 5, comment: 'Sono rimasto senza parole. Pezzo straordinario!', date: '2026-03-28', status: 'published', category: 'product' },
  { id: 'F005', customer: 'Anonymous', email: 'anon@user.com', product: 'Website Experience', rating: 2, comment: 'Checkout was a bit confusing. Would benefit from clearer steps.', date: '2026-03-20', status: 'pending', category: 'website' },
  { id: 'F006', customer: 'Yuki Tanaka', email: 'yuki.t@docomo.jp', product: 'Krobo Bead Necklace', rating: 5, comment: 'Beautiful quality. Arrived well before the estimated date.', date: '2026-03-30', status: 'published', category: 'product' },
];

const ratingColor = r => r >= 4 ? '#27ae60' : r === 3 ? '#f39c12' : '#e74c3c';

export default function FeedbackManagement() {
  const [filter, setFilter] = useState('all');
  const [feedback, setFeedback] = useState(FEEDBACK);

  const filtered = filter === 'all' ? feedback : feedback.filter(f => f.status === filter || f.category === filter);

  const avgRating = (feedback.reduce((a, f) => a + f.rating, 0) / feedback.length).toFixed(1);

  const toggleStatus = (id) => {
    setFeedback(feedback.map(f => f.id === id ? { ...f, status: f.status === 'published' ? 'hidden' : 'published' } : f));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Feedback Management</h2>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Reviews', value: feedback.length, color: '#3498db' },
          { label: 'Avg. Rating', value: `${avgRating} ★`, color: '#f39c12' },
          { label: 'Published', value: feedback.filter(f => f.status === 'published').length, color: '#27ae60' },
          { label: 'Pending Review', value: feedback.filter(f => f.status === 'pending').length, color: '#e74c3c' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {['all', 'published', 'pending', 'product', 'shipping', 'website'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '6px 14px', border: filter === f ? '2px solid #1a1a2e' : '1px solid #ddd', borderRadius: 20, background: filter === f ? '#1a1a2e' : '#fff', color: filter === f ? '#fff' : '#555', fontSize: 12, fontWeight: filter === f ? 700 : 400, cursor: 'pointer', textTransform: 'capitalize' }}>
            {f}
          </button>
        ))}
      </div>

      {/* Feedback cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map(f => (
          <div key={f.id} style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #eee', display: 'flex', gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
              {f.customer.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                <div>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{f.customer}</span>
                  <span style={{ fontSize: 12, color: '#999', marginLeft: 8 }}>{f.email}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: f.status === 'published' ? '#27ae60' : f.status === 'pending' ? '#e67e22' : '#999', fontWeight: 700, background: f.status === 'published' ? '#e8f5e9' : f.status === 'pending' ? '#fff3e0' : '#f5f5f5', padding: '2px 8px', borderRadius: 20 }}>{f.status}</span>
                  <span style={{ fontSize: 11, background: '#f0f0f0', color: '#555', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{f.category}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 2, marginBottom: 6 }}>
                {[1,2,3,4,5].map(s => <span key={s} style={{ color: s <= f.rating ? '#a08c5b' : '#ddd', fontSize: 16 }}>★</span>)}
                <span style={{ fontSize: 12, color: '#999', marginLeft: 6 }}>re: {f.product}</span>
              </div>
              <p style={{ fontSize: 13, color: '#444', lineHeight: 1.6, marginBottom: 8 }}>{f.comment}</p>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: '#bbb' }}>{new Date(f.date).toLocaleDateString()}</span>
                <button onClick={() => toggleStatus(f.id)}
                  style={{ fontSize: 12, padding: '4px 12px', border: '1px solid #ddd', borderRadius: 4, background: '#fff', cursor: 'pointer', color: '#555', fontWeight: 600 }}>
                  {f.status === 'published' ? 'Hide' : 'Publish'}
                </button>
                <button style={{ fontSize: 12, padding: '4px 12px', border: '1px solid #fcc', borderRadius: 4, background: '#fff5f5', cursor: 'pointer', color: '#c00', fontWeight: 600 }}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
