import { useState } from 'react';

const PARTNERS = [
  { id: 'PAR-001', name: 'DHL Express Ghana', type: 'Logistics', contact: 'Ama Frimpong', email: 'ama.frimpong@dhl.com', phone: '+233 30 276 5000', since: '2023-01-15', status: 'active', sla: '99.1%', coverage: 'International' },
  { id: 'PAR-002', name: 'FedEx West Africa', type: 'Logistics', contact: 'Samuel Obeng', email: 's.obeng@fedex.com', phone: '+233 30 214 0000', since: '2023-03-01', status: 'active', sla: '97.8%', coverage: 'International' },
  { id: 'PAR-003', name: 'GhanaPost', type: 'Logistics', contact: 'Comfort Asiedu', email: 'c.asiedu@ghanapost.com', phone: '+233 30 272 7221', since: '2023-01-15', status: 'active', sla: '94.2%', coverage: 'Domestic' },
  { id: 'PAR-004', name: 'Ecobank Ghana', type: 'Financial', contact: 'Kweku Amoah', email: 'k.amoah@ecobank.com', phone: '+233 30 268 0000', since: '2023-06-10', status: 'active', sla: '99.9%', coverage: 'National' },
  { id: 'PAR-005', name: 'MTN Mobile Money', type: 'Payment', contact: 'Adwoa Sarpong', email: 'a.sarpong@mtn.gh', phone: '+233 24 400 0000', since: '2024-01-01', status: 'active', sla: '99.5%', coverage: 'National' },
  { id: 'PAR-006', name: 'Ghana Tourism Authority', type: 'Marketing', contact: 'Eric Amponsah', email: 'e.amponsah@gta.gov.gh', phone: '+233 30 222 3400', since: '2024-04-01', status: 'active', sla: 'N/A', coverage: 'National' },
  { id: 'PAR-007', name: 'StarBus Cargo', type: 'Logistics', contact: 'Yaa Asantewaa', email: 'yaa@starbus.gh', phone: '+233 24 878 9900', since: '2024-09-01', status: 'review', sla: '91.5%', coverage: 'Regional' },
];

const typeColors = { Logistics: '#3498db', Financial: '#27ae60', Payment: '#9b59b6', Marketing: '#f39c12' };
const statusStyle = { active: { bg: '#e8f5e9', color: '#2e7d32' }, review: { bg: '#fff3e0', color: '#e65100' } };

export default function PartnerManagement() {
  const [typeFilter, setTypeFilter] = useState('All');
  const types = ['All', ...new Set(PARTNERS.map(p => p.type))];
  const filtered = typeFilter === 'All' ? PARTNERS : PARTNERS.filter(p => p.type === typeFilter);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Partner Management</h2>
        <button style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Add Partner</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Partners', value: PARTNERS.length, color: '#3498db' },
          { label: 'Logistics', value: PARTNERS.filter(p => p.type === 'Logistics').length, color: '#9b59b6' },
          { label: 'Financial / Payment', value: PARTNERS.filter(p => p.type === 'Financial' || p.type === 'Payment').length, color: '#27ae60' },
          { label: 'Under Review', value: PARTNERS.filter(p => p.status === 'review').length, color: '#e67e22' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {types.map(t => (
          <button key={t} onClick={() => setTypeFilter(t)}
            style={{ padding: '6px 14px', border: typeFilter === t ? '2px solid #1a1a2e' : '1px solid #ddd', borderRadius: 20, background: typeFilter === t ? '#1a1a2e' : '#fff', color: typeFilter === t ? '#fff' : '#555', fontSize: 12, fontWeight: typeFilter === t ? 700 : 400, cursor: 'pointer' }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #eee' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</h3>
                  <span style={{ fontSize: 10, fontWeight: 700, background: (typeColors[p.type] || '#ddd') + '22', color: typeColors[p.type] || '#555', padding: '2px 7px', borderRadius: 20 }}>{p.type}</span>
                </div>
                <p style={{ fontSize: 12, color: '#666' }}>{p.contact} · {p.email}</p>
                <p style={{ fontSize: 12, color: '#888' }}>{p.phone}</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[p.status].bg, color: statusStyle[p.status].color, padding: '3px 8px', borderRadius: 20, flexShrink: 0, textTransform: 'capitalize' }}>{p.status}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, paddingTop: 12, borderTop: '1px solid #f0f0f0' }}>
              {[['SLA', p.sla], ['Coverage', p.coverage], ['Since', new Date(p.since).getFullYear()]].map(([l, v]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>{v}</p>
                  <p style={{ fontSize: 10, color: '#aaa' }}>{l}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
