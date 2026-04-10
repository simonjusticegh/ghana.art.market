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
  paid:    { bg: '#e8f5e9', color: '#2e7d32' },
  unpaid:  { bg: '#fff3e0', color: '#e65100' },
  overdue: { bg: '#fdecea', color: '#c62828' },
};

// ── Generates a full standalone HTML document for the invoice ──
function buildInvoiceHTML(inv, forPrint = false) {
  const subtotal = inv.items.reduce((a, i) => a + i.total, 0);
  const artisanPayout = Math.round(subtotal * 0.8);
  const platformFee = Math.round(subtotal * 0.2);
  const shipping = 0;
  const total = subtotal + shipping;

  const statusColors = { paid: '#27ae60', unpaid: '#e65100', overdue: '#c62828' };
  const statusColor = statusColors[inv.status] || '#555';

  const itemRows = inv.items.map(item => `
    <tr>
      <td style="padding:12px 16px;font-size:14px;color:#333;border-bottom:1px solid #f0f0f0;">${item.desc}</td>
      <td style="padding:12px 16px;font-size:14px;text-align:center;color:#555;border-bottom:1px solid #f0f0f0;">${item.qty}</td>
      <td style="padding:12px 16px;font-size:14px;text-align:right;color:#555;border-bottom:1px solid #f0f0f0;">$${item.unit.toFixed(2)}</td>
      <td style="padding:12px 16px;font-size:14px;text-align:right;font-weight:700;color:#2b4a2b;border-bottom:1px solid #f0f0f0;">$${item.total.toFixed(2)}</td>
    </tr>
  `).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Invoice ${inv.id} — Ghana Art Market</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background: #f5f4f0; color: #1a1a2e; }
    .page { max-width: 780px; margin: 40px auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }

    /* Header */
    .header { background: #2b4a2b; padding: 36px 48px; display: flex; justify-content: space-between; align-items: flex-start; }
    .brand-name { font-size: 20px; font-weight: 900; color: #fff; letter-spacing: 0.04em; }
    .brand-tag  { font-size: 10px; font-weight: 700; color: #a08c5b; letter-spacing: 0.15em; text-transform: uppercase; margin-top: 3px; }
    .brand-sub  { font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 6px; line-height: 1.6; }
    .inv-label  { font-size: 32px; font-weight: 900; color: #fff; text-align: right; line-height: 1; }
    .inv-id     { font-size: 14px; font-weight: 700; color: #a08c5b; text-align: right; margin-top: 6px; }
    .inv-status { display: inline-block; margin-top: 8px; padding: 4px 14px; border-radius: 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.3); }

    /* Body */
    .body { padding: 40px 48px; }

    /* Parties */
    .parties { display: flex; justify-content: space-between; margin-bottom: 36px; }
    .party-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #a08c5b; margin-bottom: 10px; }
    .party-name  { font-size: 16px; font-weight: 700; color: #1a1a2e; }
    .party-sub   { font-size: 13px; color: #666; line-height: 1.7; margin-top: 3px; }

    .dates { text-align: right; }
    .date-row { font-size: 13px; color: #555; line-height: 1.9; }
    .date-row strong { color: #1a1a2e; }

    /* Items table */
    .items-table { width: 100%; border-collapse: collapse; margin-bottom: 32px; }
    .items-table thead tr { background: #1a1a2e; }
    .items-table thead th { padding: 11px 16px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.8); text-align: left; }
    .items-table thead th:last-child,
    .items-table thead th:nth-child(2),
    .items-table thead th:nth-child(3) { text-align: right; }
    .items-table thead th:nth-child(2) { text-align: center; }

    /* Totals */
    .totals { display: flex; justify-content: flex-end; margin-bottom: 36px; }
    .totals-box { width: 260px; }
    .total-row { display: flex; justify-content: space-between; padding: 7px 0; font-size: 13px; color: #555; border-bottom: 1px solid #f0f0f0; }
    .total-row.grand { font-size: 17px; font-weight: 900; color: #1a1a2e; border-bottom: none; padding-top: 12px; margin-top: 4px; border-top: 2px solid #1a1a2e; }
    .total-row.grand span:last-child { color: #2b4a2b; }

    /* Note */
    .artisan-note { background: #f9f7f4; border-left: 3px solid #a08c5b; border-radius: 0 6px 6px 0; padding: 14px 20px; margin-bottom: 36px; }
    .artisan-note p { font-size: 12px; color: #666; line-height: 1.7; }
    .artisan-note strong { color: #2b4a2b; }

    /* Footer */
    .footer { background: #1a2e1a; padding: 24px 48px; display: flex; justify-content: space-between; align-items: center; }
    .footer-left  { font-size: 12px; color: rgba(255,255,255,0.4); line-height: 1.7; }
    .footer-right { font-size: 12px; color: rgba(255,255,255,0.4); text-align: right; }
    .footer-right a { color: #a08c5b; text-decoration: none; }

    /* Print-only styles */
    @media print {
      body { background: #fff; }
      .page { margin: 0; border-radius: 0; box-shadow: none; max-width: 100%; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="page">
    <!-- Header -->
    <div class="header">
      <div>
        <div class="brand-name">GHANA ART MARKET</div>
        <div class="brand-tag">Authentic Ghanaian Crafts</div>
        <div class="brand-sub">14 Independence Ave, Accra, Ghana<br/>support@ghanaartmarket.com</div>
      </div>
      <div>
        <div class="inv-label">INVOICE</div>
        <div class="inv-id">${inv.id}</div>
        <div class="inv-status">${inv.status.toUpperCase()}</div>
      </div>
    </div>

    <!-- Body -->
    <div class="body">
      <!-- Bill to / Dates -->
      <div class="parties">
        <div>
          <div class="party-label">Bill To</div>
          <div class="party-name">${inv.customer}</div>
          <div class="party-sub">${inv.email}<br/>Order Reference: ${inv.order}</div>
        </div>
        <div class="dates">
          <div class="party-label">Invoice Details</div>
          <div class="date-row">Invoice #&nbsp;<strong>${inv.id}</strong></div>
          <div class="date-row">Date:&nbsp;<strong>${new Date(inv.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></div>
          <div class="date-row">Due:&nbsp;<strong style="color:${inv.status === 'overdue' ? '#c62828' : 'inherit'}">${new Date(inv.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></div>
        </div>
      </div>

      <!-- Items -->
      <table class="items-table">
        <thead>
          <tr>
            <th>Description</th>
            <th style="text-align:center">Qty</th>
            <th style="text-align:right">Unit Price</th>
            <th style="text-align:right">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemRows}
        </tbody>
      </table>

      <!-- Totals -->
      <div class="totals">
        <div class="totals-box">
          <div class="total-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
          <div class="total-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span></div>
          <div class="total-row"><span>Artisan payout (80%)</span><span>$${artisanPayout.toFixed(2)}</span></div>
          <div class="total-row"><span>Platform fee (20%)</span><span>$${platformFee.toFixed(2)}</span></div>
          <div class="total-row grand"><span>TOTAL DUE</span><span>$${total.toFixed(2)}</span></div>
        </div>
      </div>

      <!-- Artisan note -->
      <div class="artisan-note">
        <p><strong>A note on our artisans:</strong> 80% of the price paid goes directly to the artisan who crafted your item. Your purchase supports livelihoods and preserves Ghana's craft heritage.</p>
      </div>

      <!-- Action buttons — hidden when printing -->
      <div class="no-print" style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px;">
        <button onclick="window.print()" style="background:#fff;border:1px solid #ddd;padding:10px 22px;border-radius:4px;font-size:13px;font-weight:700;cursor:pointer;color:#555;font-family:inherit;">🖨 Print</button>
        <button onclick="window.print()" style="background:#2b4a2b;color:#fff;border:none;padding:10px 22px;border-radius:4px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;">⬇ Save as PDF</button>
      </div>
    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-left">
        Ghana Art Market &copy; 2026. All rights reserved.<br/>
        Registered in Ghana &nbsp;·&nbsp; VAT No: GH-VAT-0042
      </div>
      <div class="footer-right">
        <a href="https://ghanaartmarket.com">ghanaartmarket.com</a><br/>
        Thank you for supporting Ghanaian artisans.
      </div>
    </div>
  </div>

  ${forPrint ? '<script>window.onload = () => { window.print(); }<\/script>' : ''}
</body>
</html>`;
}

// Opens invoice in a new tab for viewing / printing / saving as PDF
function openInvoice(inv, autoPrint = false) {
  const html = buildInvoiceHTML(inv, autoPrint);
  const win = window.open('', '_blank');
  if (!win) { alert('Please allow pop-ups for this site to view invoices.'); return; }
  win.document.write(html);
  win.document.close();
}

export default function Invoices() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? INVOICES : INVOICES.filter(i => i.status === filter);
  const inv = selected ? INVOICES.find(i => i.id === selected) : null;

  // ── Invoice detail view ──
  if (inv) {
    return (
      <div>
        <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#FFD700', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 20, padding: 0 }}>← Back to Invoices</button>

        {/* Preview card */}
        <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', maxWidth: 740, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: 20 }}>

          {/* Invoice header */}
          <div style={{ background: '#2b4a2b', padding: '32px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', letterSpacing: '0.04em' }}>GHANA ART MARKET</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#a08c5b', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 3 }}>Authentic Ghanaian Crafts</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 6, lineHeight: 1.7 }}>14 Independence Ave, Accra, Ghana<br/>support@ghanaartmarket.com</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>INVOICE</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#a08c5b', marginTop: 4 }}>{inv.id}</div>
              <span style={{ display: 'inline-block', marginTop: 8, padding: '3px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>{inv.status}</span>
            </div>
          </div>

          <div style={{ padding: '32px 40px' }}>
            {/* Bill to + dates */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#a08c5b', marginBottom: 8 }}>Bill To</div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{inv.customer}</div>
                <div style={{ fontSize: 13, color: '#666', marginTop: 3, lineHeight: 1.7 }}>{inv.email}<br/>Order: {inv.order}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#a08c5b', marginBottom: 8 }}>Invoice Details</div>
                <div style={{ fontSize: 13, color: '#555', lineHeight: 1.9 }}>
                  <div>Invoice # <strong>{inv.id}</strong></div>
                  <div>Date: <strong>{new Date(inv.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></div>
                  <div style={{ color: inv.status === 'overdue' ? '#c62828' : '#555' }}>Due: <strong>{new Date(inv.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></div>
                </div>
              </div>
            </div>

            {/* Items */}
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 28 }}>
              <thead>
                <tr style={{ background: '#1a1a2e' }}>
                  {['Description', 'Qty', 'Unit Price', 'Total'].map((h, i) => (
                    <th key={h} style={{ padding: '10px 16px', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', textAlign: i === 0 ? 'left' : i === 1 ? 'center' : 'right' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {inv.items.map((item, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px 16px', fontSize: 13 }}>{item.desc}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, textAlign: 'center', color: '#555' }}>{item.qty}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, textAlign: 'right', color: '#555' }}>${item.unit.toFixed(2)}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, textAlign: 'right', fontWeight: 700, color: '#2b4a2b' }}>${item.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 28 }}>
              <div style={{ width: 260 }}>
                {[
                  ['Subtotal', `$${inv.amount.toFixed(2)}`],
                  ['Shipping', 'Free'],
                  ['Artisan payout (80%)', `$${Math.round(inv.amount * 0.8).toFixed(2)}`],
                  ['Platform fee (20%)', `$${Math.round(inv.amount * 0.2).toFixed(2)}`],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, color: '#555', borderBottom: '1px solid #f0f0f0' }}>
                    <span>{l}</span><span>{v}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', fontSize: 17, fontWeight: 900, color: '#1a1a2e', borderTop: '2px solid #1a1a2e', marginTop: 4 }}>
                  <span>TOTAL DUE</span><span style={{ color: '#2b4a2b' }}>${inv.amount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Artisan note */}
            <div style={{ background: '#f9f7f4', borderLeft: '3px solid #a08c5b', borderRadius: '0 6px 6px 0', padding: '14px 20px', marginBottom: 28 }}>
              <p style={{ fontSize: 12, color: '#666', lineHeight: 1.7 }}><strong style={{ color: '#2b4a2b' }}>A note on our artisans:</strong> 80% of the price paid goes directly to the artisan who crafted your item. Your purchase supports livelihoods and preserves Ghana's craft heritage.</p>
            </div>

            {/* Footer strip */}
            <div style={{ background: '#1a2e1a', borderRadius: 6, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', lineHeight: 1.7 }}>
                Ghana Art Market &copy; 2026 &nbsp;·&nbsp; VAT No: GH-VAT-0042
              </div>
              <div style={{ fontSize: 11, color: '#a08c5b' }}>ghanaartmarket.com</div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
          <button onClick={() => setSelected(null)}
            style={{ background: '#fff', border: '1px solid #ddd', padding: '10px 20px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer', color: '#555' }}>
            ← Back
          </button>
          <button onClick={() => openInvoice(inv, false)}
            style={{ background: '#1a1a2e', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            🖨 Open & Print
          </button>
          <button onClick={() => openInvoice(inv, true)}
            style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            ⬇ Download PDF
          </button>
        </div>
      </div>
    );
  }

  // ── List view ──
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
                <td style={{ padding: '12px 14px', fontSize: 12, color: inv.status === 'overdue' ? '#c62828' : '#666', fontWeight: inv.status === 'overdue' ? 700 : 400 }}>{new Date(inv.due).toLocaleDateString()}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#27ae60' }}>${inv.amount.toFixed(2)}</td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[inv.status].bg, color: statusStyle[inv.status].color, padding: '3px 10px', borderRadius: 20, textTransform: 'capitalize' }}>{inv.status}</span>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => setSelected(inv.id)}
                      style={{ background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>View</button>
                    <button onClick={() => openInvoice(inv, true)}
                      style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>PDF</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
