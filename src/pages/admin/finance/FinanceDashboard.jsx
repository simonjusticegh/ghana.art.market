import { Link } from 'react-router-dom';

const MONTHLY = [
  { month: 'Oct', revenue: 1240, orders: 8 }, { month: 'Nov', revenue: 2100, orders: 14 },
  { month: 'Dec', revenue: 3850, orders: 22 }, { month: 'Jan', revenue: 2640, orders: 17 },
  { month: 'Feb', revenue: 1980, orders: 12 }, { month: 'Mar', revenue: 3200, orders: 19 },
  { month: 'Apr', revenue: 2750, orders: 16 },
];

const RECENT_TX = [
  { id: 'TXN-4421', customer: 'James Fletcher', amount: 560, method: 'Credit Card', status: 'completed', date: '2026-04-09' },
  { id: 'TXN-4420', customer: 'Priya Mehta', amount: 530, method: 'PayPal', status: 'completed', date: '2026-04-08' },
  { id: 'TXN-4419', customer: 'Yuki Tanaka', amount: 175, method: 'Credit Card', status: 'completed', date: '2026-04-06' },
  { id: 'TXN-4418', customer: 'Sarah Kofi', amount: 85, method: 'Mobile Money', status: 'completed', date: '2026-04-05' },
  { id: 'TXN-4417', customer: 'Marco Rossi', amount: 310, method: 'Bank Transfer', status: 'pending', date: '2026-04-04' },
];

const maxRev = Math.max(...MONTHLY.map(m => m.revenue));

export default function FinanceDashboard() {
  const totalRevenue = MONTHLY.reduce((a, m) => a + m.revenue, 0);
  const totalOrders = MONTHLY.reduce((a, m) => a + m.orders, 0);
  const artisanPayout = Math.round(totalRevenue * 0.8);
  const platformFee = Math.round(totalRevenue * 0.2);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Financial Dashboard</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/admin/finance/sales" style={{ background: '#FFD700', color: '#1a1a2e', padding: '8px 16px', borderRadius: 4, fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>Sales Report</Link>
          <Link to="/admin/finance/invoices" style={{ background: '#2b4a2b', color: '#fff', padding: '8px 16px', borderRadius: 4, fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>Invoices</Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total Revenue (YTD)', value: `$${totalRevenue.toLocaleString()}`, sub: '+23% vs last year', color: '#27ae60' },
          { label: 'Artisan Payouts (80%)', value: `$${artisanPayout.toLocaleString()}`, sub: 'Fair trade disbursement', color: '#3498db' },
          { label: 'Platform Revenue (20%)', value: `$${platformFee.toLocaleString()}`, sub: 'Net operating income', color: '#9b59b6' },
          { label: 'Total Orders', value: totalOrders, sub: 'Past 7 months', color: '#f39c12' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '18px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 24, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#555', marginTop: 4, fontWeight: 600 }}>{label}</p>
            <p style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>{sub}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Revenue Bar Chart */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Monthly Revenue</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 160 }}>
            {MONTHLY.map(m => (
              <div key={m.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 10, color: '#666' }}>${(m.revenue / 1000).toFixed(1)}k</span>
                <div style={{ width: '100%', background: '#2b4a2b', borderRadius: '4px 4px 0 0', height: `${(m.revenue / maxRev) * 120}px`, transition: 'height 0.3s' }} />
                <span style={{ fontSize: 10, color: '#999' }}>{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Revenue Breakdown</h3>
          {[
            { label: 'Wood Carvings', pct: 32, color: '#8B4513' },
            { label: 'Textiles & Kente', pct: 28, color: '#a08c5b' },
            { label: 'Metalwork', pct: 18, color: '#666' },
            { label: 'Jewelry', pct: 12, color: '#c0392b' },
            { label: 'Others', pct: 10, color: '#bdc3c7' },
          ].map(({ label, pct, color }) => (
            <div key={label} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: '#555' }}>{label}</span>
                <span style={{ fontWeight: 700 }}>{pct}%</span>
              </div>
              <div style={{ height: 6, background: '#f0f0f0', borderRadius: 3 }}>
                <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 24 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Recent Transactions</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
              {['Transaction ID', 'Customer', 'Amount', 'Method', 'Date', 'Status'].map(h => (
                <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#888', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RECENT_TX.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                <td style={{ padding: '12px 12px', fontSize: 13, fontWeight: 600, color: '#1a1a2e' }}>{tx.id}</td>
                <td style={{ padding: '12px 12px', fontSize: 13 }}>{tx.customer}</td>
                <td style={{ padding: '12px 12px', fontSize: 14, fontWeight: 700, color: '#27ae60' }}>${tx.amount}</td>
                <td style={{ padding: '12px 12px', fontSize: 12, color: '#666' }}>{tx.method}</td>
                <td style={{ padding: '12px 12px', fontSize: 12, color: '#666' }}>{new Date(tx.date).toLocaleDateString()}</td>
                <td style={{ padding: '12px 12px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: tx.status === 'completed' ? '#e8f5e9' : '#fff3e0', color: tx.status === 'completed' ? '#2e7d32' : '#e65100', padding: '3px 10px', borderRadius: 20 }}>{tx.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
