import { useState } from 'react';

const SUPPLIERS = [
  { id: 'SUP-001', name: 'Kwame Asante Workshop', contact: 'Kwame Asante', email: 'kwame@asantecraft.gh', phone: '+233 24 111 2222', region: 'Ashanti', category: 'Wood Carvings', products: 4, rating: 4.9, status: 'active', joinedAt: '2023-06-01', lastDelivery: '2026-04-01' },
  { id: 'SUP-002', name: 'Boateng Textiles', contact: 'Ama Boateng', email: 'ama@boatengtextiles.gh', phone: '+233 20 333 4444', region: 'Volta', category: 'Textiles & Kente', products: 6, rating: 4.7, status: 'active', joinedAt: '2023-08-15', lastDelivery: '2026-04-03' },
  { id: 'SUP-003', name: 'Mensah Metalworks', contact: 'Kofi Mensah', email: 'kofi@mensahmetal.gh', phone: '+233 27 555 6666', region: 'Greater Accra', category: 'Metalwork', products: 3, rating: 4.8, status: 'active', joinedAt: '2024-01-10', lastDelivery: '2026-03-25' },
  { id: 'SUP-004', name: 'Osei Beads & Jewelry', contact: 'Abena Osei', email: 'abena@oseibeads.gh', phone: '+233 24 777 8888', region: 'Eastern', category: 'Jewelry', products: 5, rating: 4.6, status: 'active', joinedAt: '2024-03-20', lastDelivery: '2026-04-06' },
  { id: 'SUP-005', name: 'Darko Woodcraft', contact: 'Yaw Darko', email: 'yaw@darkowood.gh', phone: '+233 20 999 0000', region: 'Brong-Ahafo', category: 'Wood Carvings', products: 4, rating: 4.5, status: 'active', joinedAt: '2024-05-01', lastDelivery: '2026-04-01' },
  { id: 'SUP-006', name: 'Accra Music Crafts', contact: 'Fiifi Agyei', email: 'fiifi@accramusic.gh', phone: '+233 26 112 2334', region: 'Greater Accra', category: 'Musical Instruments', products: 2, rating: 4.3, status: 'review', joinedAt: '2025-01-12', lastDelivery: '2026-02-20' },
];

const statusStyle = { active: { bg: '#e8f5e9', color: '#2e7d32' }, review: { bg: '#fff3e0', color: '#e65100' }, inactive: { bg: '#f5f5f5', color: '#757575' } };

export default function SupplierManagement() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = SUPPLIERS.filter(s => !search || (s.name + s.contact + s.region + s.category).toLowerCase().includes(search.toLowerCase()));
  const sup = selected ? SUPPLIERS.find(s => s.id === selected) : null;

  if (sup) {
    return (
      <div>
        <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#FFD700', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 20, padding: 0 }}>← Back to Suppliers</button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ background: '#fff', borderRadius: 10, padding: 24, gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700 }}>{sup.name.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 700 }}>{sup.name}</h2>
                  <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[sup.status].bg, color: statusStyle[sup.status].color, padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{sup.status}</span>
                </div>
                <p style={{ fontSize: 13, color: '#666' }}>{sup.contact} · {sup.email} · {sup.phone}</p>
                <p style={{ fontSize: 13, color: '#666' }}>{sup.region} Region · {sup.category}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: 26, fontWeight: 900, color: '#f39c12' }}>{sup.rating} ★</p>
                <p style={{ fontSize: 12, color: '#888' }}>Supplier Rating</p>
              </div>
            </div>
          </div>

          {[['Products Listed', sup.products], ['Member Since', new Date(sup.joinedAt).toLocaleDateString()], ['Last Delivery', new Date(sup.lastDelivery).toLocaleDateString()], ['Rating', sup.rating + ' / 5.0']].map(([l, v]) => (
            <div key={l} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px' }}>
              <p style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e' }}>{v}</p>
              <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{l}</p>
            </div>
          ))}

          <div style={{ background: '#fff', borderRadius: 10, padding: 20, gridColumn: '1 / -1' }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Recent Performance</h3>
            {['On-Time Delivery', 'Quality Score', 'Response Rate', 'Order Fulfillment'].map((metric, i) => {
              const pct = [96, 98, 88, 100][i];
              return (
                <div key={metric} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: '#555' }}>{metric}</span>
                    <span style={{ fontWeight: 700, color: pct >= 95 ? '#27ae60' : '#e67e22' }}>{pct}%</span>
                  </div>
                  <div style={{ height: 6, background: '#f0f0f0', borderRadius: 3 }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: pct >= 95 ? '#27ae60' : '#e67e22', borderRadius: 3 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Supplier Management</h2>
        <button style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Add Supplier</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Suppliers', value: SUPPLIERS.length, color: '#3498db' },
          { label: 'Active', value: SUPPLIERS.filter(s => s.status === 'active').length, color: '#27ae60' },
          { label: 'Under Review', value: SUPPLIERS.filter(s => s.status === 'review').length, color: '#e67e22' },
          { label: 'Avg Rating', value: (SUPPLIERS.reduce((a, s) => a + s.rating, 0) / SUPPLIERS.length).toFixed(1) + ' ★', color: '#f39c12' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 18 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search suppliers…"
          style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13, boxSizing: 'border-box' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(s => (
          <div key={s.id} style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #eee', display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, flexShrink: 0 }}>{s.name.charAt(0)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{s.name}</span>
                <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[s.status].bg, color: statusStyle[s.status].color, padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{s.status}</span>
              </div>
              <p style={{ fontSize: 12, color: '#666' }}>{s.contact} · {s.region} · {s.category}</p>
              <p style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>{s.products} products · Last delivery: {new Date(s.lastDelivery).toLocaleDateString()}</p>
            </div>
            <div style={{ textAlign: 'center', marginRight: 10 }}>
              <p style={{ fontSize: 20, fontWeight: 700, color: '#f39c12' }}>{s.rating}</p>
              <p style={{ fontSize: 10, color: '#aaa' }}>Rating</p>
            </div>
            <button onClick={() => setSelected(s.id)} style={{ background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '7px 16px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}>View Profile</button>
          </div>
        ))}
      </div>
    </div>
  );
}
