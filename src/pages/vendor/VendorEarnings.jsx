import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { supabase } from '../../lib/supabase';

export default function VendorEarnings() {
  const { userInfo } = useSelector(s => s.user);
  const artisanId    = userInfo?.artisanId;
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!artisanId) { setLoading(false); return; }
      const { data } = await supabase
        .from('order_items')
        .select('quantity, price, orders(status, created_at)')
        .eq('artisan_id', artisanId)
        .order('id', { ascending: false });
      setItems(data || []);
      setLoading(false);
    };
    load();
  }, [artisanId]);

  const delivered = items.filter(i => i.orders?.status === 'delivered');
  const pending   = items.filter(i => ['pending','processing','shipped'].includes(i.orders?.status));
  const totalGross    = items.reduce((a, i) => a + i.quantity * i.price, 0);
  const totalEarned   = delivered.reduce((a, i) => a + i.quantity * i.price * 0.8, 0);
  const totalPending  = pending.reduce((a, i) => a + i.quantity * i.price * 0.8, 0);

  // Group by month
  const byMonth = {};
  delivered.forEach(i => {
    const month = i.orders?.created_at ? new Date(i.orders.created_at).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'Unknown';
    if (!byMonth[month]) byMonth[month] = 0;
    byMonth[month] += i.quantity * i.price * 0.8;
  });

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Earnings</h2>
        <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>You receive 80% of every sale. Payouts are released once orders are delivered.</p>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
        {[
          { label: 'Total Earned (Paid Out)', value: `$${totalEarned.toFixed(2)}`,   color: '#27ae60', icon: '✅' },
          { label: 'Pending (In Transit)',    value: `$${totalPending.toFixed(2)}`,   color: '#e67e22', icon: '⏳' },
          { label: 'Gross Sales',             value: `$${totalGross.toFixed(2)}`,     color: '#3498db', icon: '📊' },
        ].map(({ label, value, color, icon }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 10, padding: '24px 24px', borderLeft: `4px solid ${color}` }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
            <p style={{ fontSize: 26, fontWeight: 700, color }}>{loading ? '…' : value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 4 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Payout rate info */}
      <div style={{ background: '#f9f7f4', border: '1px solid #e0d8c8', borderLeft: '4px solid #a08c5b', borderRadius: '0 8px 8px 0', padding: '16px 20px', marginBottom: 28 }}>
        <p style={{ fontSize: 13, color: '#555', lineHeight: 1.7 }}>
          <strong style={{ color: '#2b4a2b' }}>Your payout rate is 80%.</strong> For every $100 of sales, you receive $80. The remaining 20% covers platform fees, payment processing, and global marketing. Payouts are triggered automatically when orders reach "Delivered" status.
        </p>
      </div>

      {/* Monthly breakdown */}
      {!loading && Object.keys(byMonth).length > 0 && (
        <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: 24, marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Monthly Breakdown</h3>
          {Object.entries(byMonth).map(([month, amount]) => (
            <div key={month} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ fontSize: 14, color: '#333' }}>{month}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#27ae60' }}>${amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Transaction log */}
      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>Transaction History</h3>
        </div>
        {loading ? <p style={{ color: '#aaa', padding: 20 }}>Loading…</p> : items.length === 0 ? (
          <p style={{ color: '#aaa', textAlign: 'center', padding: 32 }}>No transactions yet</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f9f9f9' }}>
              <tr>{['Date', 'Gross Sale', 'Your 80%', 'Order Status'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {items.map((item, i) => {
                const gross  = item.quantity * item.price;
                const payout = gross * 0.8;
                const isPaid = item.orders?.status === 'delivered';
                return (
                  <tr key={i} style={{ borderTop: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <td style={{ padding: '11px 16px', fontSize: 13, color: '#555' }}>{item.orders?.created_at ? new Date(item.orders.created_at).toLocaleDateString('en-GB') : '—'}</td>
                    <td style={{ padding: '11px 16px', fontSize: 13, fontWeight: 600 }}>${gross.toFixed(2)}</td>
                    <td style={{ padding: '11px 16px', fontSize: 13, fontWeight: 700, color: isPaid ? '#27ae60' : '#e67e22' }}>${payout.toFixed(2)}</td>
                    <td style={{ padding: '11px 16px' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, background: isPaid ? '#e8f5e9' : '#fff3e0', color: isPaid ? '#2e7d32' : '#e65100', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>
                        {item.orders?.status || '—'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
