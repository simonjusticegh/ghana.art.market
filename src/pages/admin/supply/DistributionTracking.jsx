const SHIPMENTS = [
  { id: 'DIST-2041', origin: 'Kumasi Workshop', destination: 'Accra Fulfillment Hub', carrier: 'GhanaPost Express', items: 12, weight: '8.4 kg', dispatch: '2026-04-07', eta: '2026-04-09', status: 'arrived', type: 'inbound' },
  { id: 'DIST-2040', origin: 'Volta Textiles Studio', destination: 'Accra Fulfillment Hub', carrier: 'StarBus Cargo', items: 20, weight: '14.2 kg', dispatch: '2026-04-06', eta: '2026-04-08', status: 'arrived', type: 'inbound' },
  { id: 'DIST-2039', origin: 'Accra Fulfillment Hub', destination: 'DHL Tokyo Gateway', carrier: 'DHL Express', items: 2, weight: '1.1 kg', dispatch: '2026-04-07', eta: '2026-04-14', status: 'in_transit', type: 'outbound' },
  { id: 'DIST-2038', origin: 'Accra Fulfillment Hub', destination: 'FedEx Frankfurt Hub', carrier: 'FedEx', items: 3, weight: '2.6 kg', dispatch: '2026-04-06', eta: '2026-04-12', status: 'in_transit', type: 'outbound' },
  { id: 'DIST-2037', origin: 'Accra Fulfillment Hub', destination: 'GhanaPost Accra South', carrier: 'GhanaPost', items: 1, weight: '0.9 kg', dispatch: '2026-04-09', eta: '2026-04-09', status: 'out_for_delivery', type: 'outbound' },
  { id: 'DIST-2036', origin: 'Eastern Region Craft Hub', destination: 'Accra Fulfillment Hub', carrier: 'StarBus Cargo', items: 8, weight: '5.8 kg', dispatch: '2026-04-08', eta: '2026-04-10', status: 'in_transit', type: 'inbound' },
];

const statusStyle = {
  in_transit: { bg: '#ede7f6', color: '#4527a0', label: 'In Transit' },
  arrived: { bg: '#e8f5e9', color: '#2e7d32', label: 'Arrived' },
  out_for_delivery: { bg: '#e0f7fa', color: '#00695c', label: 'Out for Delivery' },
  dispatched: { bg: '#e3f2fd', color: '#1565c0', label: 'Dispatched' },
};

const typeStyle = {
  inbound: { bg: '#e8f5e9', color: '#1b5e20' },
  outbound: { bg: '#e3f2fd', color: '#0d47a1' },
};

export default function DistributionTracking() {
  const inbound = SHIPMENTS.filter(s => s.type === 'inbound');
  const outbound = SHIPMENTS.filter(s => s.type === 'outbound');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Distribution Tracking</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Shipments', value: SHIPMENTS.length, color: '#3498db' },
          { label: 'Inbound', value: inbound.length, color: '#27ae60' },
          { label: 'Outbound', value: outbound.length, color: '#9b59b6' },
          { label: 'In Transit', value: SHIPMENTS.filter(s => s.status === 'in_transit').length, color: '#f39c12' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Distribution Flow Diagram */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20 }}>Supply Chain Flow</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, overflowX: 'auto', paddingBottom: 8 }}>
          {[
            { label: 'Artisan\nWorkshops', count: 5, icon: '🏺', color: '#8B4513' },
            { arrow: '→', label: 'Inbound' },
            { label: 'Accra\nFulfillment Hub', count: null, icon: '🏭', color: '#2b4a2b' },
            { arrow: '→', label: 'Outbound' },
            { label: 'International\nCarriers', count: 3, icon: '✈️', color: '#1565c0' },
            { arrow: '→', label: 'Final mile' },
            { label: 'Customer\nDelivery', count: null, icon: '🏠', color: '#27ae60' },
          ].map((node, i) => node.arrow ? (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 12px', color: '#999' }}>
              <span style={{ fontSize: 22 }}>{node.arrow}</span>
              <span style={{ fontSize: 10, color: '#bbb', whiteSpace: 'nowrap' }}>{node.label}</span>
            </div>
          ) : (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: node.color + '11', border: `2px solid ${node.color}33`, borderRadius: 10, padding: '14px 18px', minWidth: 100, textAlign: 'center' }}>
              <span style={{ fontSize: 28, marginBottom: 6 }}>{node.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: node.color, whiteSpace: 'pre-line', lineHeight: 1.4 }}>{node.label}</span>
              {node.count && <span style={{ fontSize: 10, color: '#aaa', marginTop: 4 }}>{node.count} suppliers</span>}
            </div>
          ))}
        </div>
      </div>

      {[{ title: 'Inbound Shipments (Artisan → Hub)', data: inbound }, { title: 'Outbound Shipments (Hub → Customer)', data: outbound }].map(({ title, data }) => (
        <div key={title} style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>{title}</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                {['Shipment ID', 'Origin', 'Destination', 'Carrier', 'Items', 'Dispatched', 'ETA', 'Status'].map(h => (
                  <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map(s => (
                <tr key={s.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                  <td style={{ padding: '10px 10px', fontSize: 12, fontWeight: 600, color: '#1a1a2e' }}>{s.id}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, color: '#555' }}>{s.origin}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, color: '#555' }}>{s.destination}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, color: '#666' }}>{s.carrier}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, textAlign: 'center' }}>{s.items}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, color: '#666' }}>{new Date(s.dispatch).toLocaleDateString()}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, color: '#666' }}>{new Date(s.eta).toLocaleDateString()}</td>
                  <td style={{ padding: '10px 10px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[s.status].bg, color: statusStyle[s.status].color, padding: '2px 8px', borderRadius: 20 }}>{statusStyle[s.status].label}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
