import { useState } from 'react';
import { Link } from 'react-router-dom';

const INVOICES = [
  { id: 'INV-2041', order: 'ORD-1041', customer: 'James Fletcher', email: 'j.fletcher@rogers.ca', date: '2026-04-09', due: '2026-04-23', amount: 560, status: 'paid', items: [{ desc: 'Hand-Woven Kente Cloth Set', qty: 1, unit: 560, total: 560 }] },
  { id: 'INV-2040', order: 'ORD-1040', customer: 'Priya Mehta', email: 'priya.m@outlook.com', date: '2026-04-08', due: '2026-04-22', amount: 530, status: 'paid', items: [{ desc: 'Lost-Wax Brass Figurine', qty: 1, unit: 530, total: 530 }] },
  { id: 'INV-2039', order: 'ORD-1039', customer: 'Yuki Tanaka', email: 'yuki.t@docomo.jp', date: '2026-04-06', due: '2026-04-20', amount: 175, status: 'paid', items: [{ desc: 'Krobo Bead Necklace', qty: 2, unit: 87.5, total: 175 }] },
  { id: 'INV-2038', order: 'ORD-1038', customer: 'Sarah Kofi', email: 'sarah.kofi@gmail.com', date: '2026-04-05', due: '2026-04-19', amount: 85, status: 'paid', items: [{ desc: 'Adinkra Symbol Panel', qty: 1, unit: 85, total: 85 }] },
  { id: 'INV-2037', order: 'ORD-1037', customer: 'Marco Rossi', email: 'marco.rossi@mail.it', date: '2026-04-04', due: '2026-04-18', amount: 310, status: 'unpaid', items: [{ desc: 'Akuaba Fertility Doll', qty: 1, unit: 310, total: 310 }] },
  { id: 'INV-2036', order: 'ORD-1036', customer: 'Elena Müller', email: 'elena.mueller@web.de', date: '2026-04-03', due: '2026-04-17', amount: 135, status: 'paid', items: [{ desc: 'Wax Print Fabric (3m)', qty: 3, unit: 45, total: 135 }] },
  { id: 'INV-2035', order: 'ORD-1035', customer: 'David Osei', email: 'david.osei@yahoo.com', date: '2026-04-01', due: '2026-04-15', amount: 420, status: 'overdue', items: [{ desc: 'Ceremonial Stool Set', qty: 1, unit: 420, total: 420 }] },
];

const statusStyle = {
  paid: { bg: '#e8f5e9', color: '#2e7d32' },
  unpaid: { bg: '#fff3e0', color: '#e65100' },
  overdue: { bg: '#fdecea', color: '#c62828' },
};

export default function Invoices() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? INVOICES : INVOICES.filter(i => i.status === filter);

  const inv = selected ? INVOICES.find(i => i.id === selected) : null;

  if (inv) {
    return (
      <div>
        <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#FFD700', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 20, padding: 0 }}>← Back to Invoices</button>

        <div style={{ background: '#fff', borderRadius: 10, padding: 36, maxWidth: 700 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#2b4a2b', marginBottom: 4 }}>Ghana Art Market</div>
              <div style={{ fontSize: 12, color: '#888' }}>14 Independence Ave, Accra, Ghana</div>
              <div style={{ fontSize: 12, color: '#888' }}>support@ghanaartmarket.com</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#1a1a2e', marginBottom: 4 }}>INVOICE</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#555' }}>{inv.id}</div>
              <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[inv.status].bg, color: statusStyle[inv.status].color, padding: '3px 10px', borderRadius: 20, display: 'inline-block', marginTop: 6 }}>{inv.status.toUpperCase()}</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Bill To</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{inv.customer}</div>
              <div style={{ fontSize: 13, color: '#666' }}>{inv.email}</div>
              <div style={{ fontSize: 13, color: '#666' }}>Order: {inv.order}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Details</div>
              <div style={{ fontSize: 13, color: '#555' }}>Date: {new Date(inv.date).toLocaleDateString()}</div>
              <div style={{ fontSize: 13, color: '#555' }}>Due: {new Date(inv.due).toLocaleDateString()}</div>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 24 }}>
            <thead>
              <tr style={{ background: '#1a1a2e', color: '#fff' }}>
                {['Description', 'Qty', 'Unit Price', 'Total'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inv.items.map((item, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '12px 14px', fontSize: 13 }}>{item.desc}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, textAlign: 'center' }}>{item.qty}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13 }}>${item.unit.toFixed(2)}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700 }}>${item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ width: 220 }}>
              {[['Subtotal', inv.amount], ['Artisan (80%)', Math.round(inv.amount * 0.8)], ['Platform Fee (20%)', Math.round(inv.amount * 0.2)]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontSize: 13, borderBottom: '1px solid #f0f0f0', color: '#555' }}>
                  <span>{l}</span><span>${v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', fontSize: 16, fontWeight: 900, color: '#1a1a2e' }}>
                <span>TOTAL</span><span>${inv.amount}</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px dashed #eee', textAlign: 'center', fontSize: 12, color: '#aaa' }}>
            Thank you for supporting Ghanaian artisans. · ghanaartmarket.com
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 24 }}>
            <button style={{ background: '#fff', border: '1px solid #ddd', padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer', color: '#555' }}>Print</button>
            <button style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Download PDF</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Link to="/admin/finance" style={{ fontSize: 12, color: '#FFD700', textDecoration: 'none', fontWeight: 600 }}>← Finance Dashboard</Link>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>Invoices</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Invoiced', value: `$${INVOICES.reduce((a, i) => a + i.amount, 0).toLocaleString()}`, color: '#3498db' },
          { label: 'Paid', value: INVOICES.filter(i => i.status === 'paid').length, color: '#27ae60' },
          { label: 'Overdue', value: INVOICES.filter(i => i.status === 'overdue').length, color: '#e74c3c' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {['all', 'paid', 'unpaid', 'overdue'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '6px 14px', border: filter === f ? '2px solid #1a1a2e' : '1px solid #ddd', borderRadius: 20, background: filter === f ? '#1a1a2e' : '#fff', color: filter === f ? '#fff' : '#555', fontSize: 12, fontWeight: filter === f ? 700 : 400, cursor: 'pointer', textTransform: 'capitalize' }}>
            {f}
          </button>
        ))}
      </div>

      <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#1a1a2e', color: '#fff' }}>
            <tr>
              {['Invoice', 'Order', 'Customer', 'Date', 'Due Date', 'Amount', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv, i) => (
              <tr key={inv.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#1a1a2e' }}>{inv.id}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{inv.order}</td>
                <td style={{ padding: '12px 14px', fontSize: 13 }}>{inv.customer}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{new Date(inv.date).toLocaleDateString()}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: inv.status === 'overdue' ? '#c62828' : '#666' }}>{new Date(inv.due).toLocaleDateString()}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#27ae60' }}>${inv.amount}</td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[inv.status].bg, color: statusStyle[inv.status].color, padding: '3px 10px', borderRadius: 20, textTransform: 'capitalize' }}>{inv.status}</span>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <button onClick={() => setSelected(inv.id)} style={{ background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
