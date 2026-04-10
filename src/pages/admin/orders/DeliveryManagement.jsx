const DELIVERIES = [
  { id: 'ORD-1039', tracking: 'GHA-2026-XK91', customer: 'Yuki Tanaka', country: 'Japan', carrier: 'DHL Express', status: 'in_transit', eta: '2026-04-14', lastScan: 'Tokyo Hub — Apr 8, 14:22' },
  { id: 'ORD-1036', tracking: 'GHA-2026-WM44', customer: 'Elena Müller', country: 'Germany', carrier: 'FedEx', status: 'in_transit', eta: '2026-04-12', lastScan: 'Frankfurt Airport — Apr 8, 08:10' },
  { id: 'ORD-1035', tracking: 'GHA-2026-LP22', customer: 'David Osei', country: 'Ghana', carrier: 'GhanaPost', status: 'out_for_delivery', eta: '2026-04-09', lastScan: 'Accra Distribution — Apr 9, 07:00' },
  { id: 'ORD-1034', tracking: 'GHA-2026-BR08', customer: 'Amina Bah', country: 'Senegal', carrier: 'DHL Express', status: 'processing', eta: '2026-04-17', lastScan: 'Accra Warehouse — Apr 8, 09:00' },
  { id: 'ORD-1041', tracking: 'GHA-2026-JF55', customer: 'James Fletcher', country: 'Canada', carrier: 'FedEx', status: 'delivered', eta: '2026-04-09', lastScan: 'Toronto — Apr 9, 11:30 (Delivered)' },
  { id: 'ORD-1040', tracking: 'GHA-2026-PM33', customer: 'Priya Mehta', country: 'United Kingdom', carrier: 'Royal Mail', status: 'delivered', eta: '2026-04-08', lastScan: 'London — Apr 8, 14:00 (Delivered)' },
];

const statusStyle = {
  processing: { bg: '#fff3e0', color: '#e65100', label: 'Processing' },
  in_transit: { bg: '#ede7f6', color: '#4527a0', label: 'In Transit' },
  out_for_delivery: { bg: '#e0f7fa', color: '#00695c', label: 'Out for Delivery' },
  delivered: { bg: '#e8f5e9', color: '#2e7d32', label: 'Delivered' },
};

const carrierColors = { 'DHL Express': '#FFCC00', 'FedEx': '#FF6600', 'GhanaPost': '#009900', 'Royal Mail': '#CC0000' };

export default function DeliveryManagement() {
  const active = DELIVERIES.filter(d => d.status !== 'delivered');
  const delivered = DELIVERIES.filter(d => d.status === 'delivered');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Delivery Management</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Active Shipments', value: active.length, color: '#3498db' },
          { label: 'Out for Delivery', value: DELIVERIES.filter(d => d.status === 'out_for_delivery').length, color: '#00695c' },
          { label: 'In Transit', value: DELIVERIES.filter(d => d.status === 'in_transit').length, color: '#4527a0' },
          { label: 'Delivered Today', value: delivered.length, color: '#27ae60' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Active Shipments</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {active.map(d => (
            <div key={d.id} style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{ width: 42, height: 42, borderRadius: 8, background: (carrierColors[d.carrier] || '#eee') + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📦</div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e' }}>{d.id}</p>
                  <p style={{ fontSize: 12, color: '#666' }}>{d.customer} · {d.country}</p>
                  <p style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>{d.tracking} · {d.carrier}</p>
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: '#aaa' }}>Last scan</p>
                <p style={{ fontSize: 12, color: '#444', fontWeight: 600 }}>{d.lastScan}</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: '#aaa' }}>ETA</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e' }}>{new Date(d.eta).toLocaleDateString()}</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[d.status].bg, color: statusStyle[d.status].color, padding: '4px 12px', borderRadius: 20 }}>{statusStyle[d.status].label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Recently Delivered</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
              {['Order', 'Customer', 'Country', 'Carrier', 'Tracking', 'Delivered'].map(h => (
                <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {delivered.map(d => (
              <tr key={d.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                <td style={{ padding: '10px 10px', fontSize: 13, fontWeight: 600 }}>{d.id}</td>
                <td style={{ padding: '10px 10px', fontSize: 13 }}>{d.customer}</td>
                <td style={{ padding: '10px 10px', fontSize: 12, color: '#666' }}>{d.country}</td>
                <td style={{ padding: '10px 10px', fontSize: 12, color: '#666' }}>{d.carrier}</td>
                <td style={{ padding: '10px 10px', fontSize: 12, color: '#666', fontFamily: 'monospace' }}>{d.tracking}</td>
                <td style={{ padding: '10px 10px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: '#e8f5e9', color: '#2e7d32', padding: '2px 8px', borderRadius: 20 }}>Delivered</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
