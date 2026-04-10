import { useState } from 'react';

const FAQ = [
  { q: 'Are all products authentic?', a: 'Yes. Every item is sourced directly from verified Ghanaian artisans and comes with a Certificate of Origin signed by the maker and our authentication panel.' },
  { q: 'How long does shipping take?', a: 'Domestic (Ghana): 3–5 business days. West Africa: 7–10 days. International: 10–21 business days depending on destination.' },
  { q: 'Can I return an item?', a: 'We accept returns within 14 days of delivery for items in original condition. Contact our support team to initiate a return. Custom/one-of-a-kind pieces are non-refundable.' },
  { q: 'How are artisans compensated?', a: 'Artisans receive 80% of every sale price. We believe in a fair-trade model that sustains craft traditions and livelihoods across Ghana\'s regions.' },
  { q: 'Do you ship fragile items safely?', a: 'Yes. Pottery, wood carvings, and metalwork are individually wrapped in archival tissue and padded in custom boxes with insurance included for every order.' },
  { q: 'How do I track my order?', a: 'After your order is confirmed you\'ll receive a tracking number by email. You can also track in real-time on our Order Tracking page or your Customer Dashboard.' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', category: 'General Inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 52 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 8 }}>We're Here to Help</p>
        <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>Contact & Support</h1>
        <p style={{ fontSize: 15, color: '#666', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>Have a question about an artifact, your order, or our artisan program? Reach out — we typically respond within 24 hours.</p>
      </div>

      {/* Contact Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 52 }}>
        {[
          { icon: '📧', title: 'Email Us', info: 'support@ghanaartmarket.com', note: 'Response within 24 hours' },
          { icon: '📞', title: 'Call Us', info: '+233 (0) 30 000 0000', note: 'Mon–Fri, 9am–6pm GMT' },
          { icon: '📍', title: 'Visit Us', info: '14 Independence Ave, Accra', note: 'By appointment only' },
        ].map(({ icon, title, info, note }) => (
          <div key={title} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{title}</h3>
            <p style={{ fontSize: 14, color: '#333', fontWeight: 600, marginBottom: 4 }}>{info}</p>
            <p style={{ fontSize: 12, color: '#999' }}>{note}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginBottom: 60 }}>

        {/* Contact Form */}
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 20 }}>Send Us a Message</h2>
          {submitted ? (
            <div style={{ background: '#f0f9f0', border: '1px solid #3ed660', borderRadius: 4, padding: 32, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>✓</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1a5c1a', marginBottom: 8 }}>Message Sent!</h3>
              <p style={{ fontSize: 14, color: '#555' }}>Thank you, <strong>{form.name}</strong>. We've received your message and will respond to <strong>{form.email}</strong> within 24 hours.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', category: 'General Inquiry', message: '' }); }}
                style={{ marginTop: 20, background: '#2b4a2b', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 3, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 28 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                {[['Full Name', 'name', 'text'], ['Email Address', 'email', 'email']].map(([l, k, t]) => (
                  <div key={k}>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#555', marginBottom: 6, textTransform: 'uppercase' }}>{l}</label>
                    <input type={t} required value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}
                      style={{ width: '100%', border: '1px solid #ddd', borderRadius: 3, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box' }} />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#555', marginBottom: 6, textTransform: 'uppercase' }}>Category</label>
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                  style={{ width: '100%', border: '1px solid #ddd', borderRadius: 3, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa' }}>
                  {['General Inquiry', 'Order Issue', 'Product Question', 'Return Request', 'Artisan Program', 'Wholesale / B2B', 'Technical Support'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#555', marginBottom: 6, textTransform: 'uppercase' }}>Subject</label>
                <input type="text" required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                  style={{ width: '100%', border: '1px solid #ddd', borderRadius: 3, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#555', marginBottom: 6, textTransform: 'uppercase' }}>Message</label>
                <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe your inquiry in detail…"
                  style={{ width: '100%', border: '1px solid #ddd', borderRadius: 3, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit' }} />
              </div>
              <button type="submit" style={{ width: '100%', background: '#2b4a2b', color: '#fff', border: 'none', padding: '13px', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', borderRadius: 3, cursor: 'pointer' }}>
                SEND MESSAGE
              </button>
            </form>
          )}
        </div>

        {/* FAQ */}
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 20 }}>Frequently Asked Questions</h2>
          <div>
            {FAQ.map((item, i) => (
              <div key={i} style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, marginBottom: 8, overflow: 'hidden' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', background: openFaq === i ? '#f9f7f4' : '#fff', border: 'none', padding: '16px 18px', textAlign: 'left', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#1a1a1a' }}>
                  {item.q}
                  <span style={{ fontSize: 18, color: '#a08c5b', fontWeight: 300, flexShrink: 0, marginLeft: 12 }}>{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 18px 16px', background: '#f9f7f4' }}>
                    <p style={{ fontSize: 13, color: '#555', lineHeight: 1.7 }}>{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map / Location banner */}
      <div style={{ background: '#2b4a2b', borderRadius: 4, padding: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
        <div>
          <h3 style={{ color: '#fff', fontSize: 22, fontWeight: 900, marginBottom: 8 }}>Are You an Artisan?</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, maxWidth: 400 }}>Join our marketplace and reach buyers worldwide. Apply to list your crafts — we handle payments, logistics, and marketing.</p>
        </div>
        <a href="/register" style={{ background: '#a08c5b', color: '#fff', padding: '14px 28px', borderRadius: 3, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', display: 'inline-block', whiteSpace: 'nowrap' }}>APPLY NOW</a>
      </div>
    </div>
  );
}
