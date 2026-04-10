import { useState } from 'react';
import { supabase } from '../lib/supabase';

const REGIONS = ['Greater Accra','Ashanti','Volta','Eastern','Western','Central','Northern','Upper East','Upper West','Brong-Ahafo','Oti','Bono','Ahafo','Savannah','North East','Western North'];
const CRAFTS = ['Wood Carvings','Textiles & Kente','Metalwork','Jewelry','Pottery','Basket Weaving','Musical Instruments','Leather Goods','Painting','Beadwork','Other'];

export default function BecomeMemberPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', region: '', bio: '',
    specialty: [], years_experience: '', ig_handle: '', website: '',
    why_join: '', agree: false,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleCraft = c => set('specialty', form.specialty.includes(c) ? form.specialty.filter(x => x !== c) : [...form.specialty, c]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('artisans').insert([{
      name: form.name, email: form.email, phone: form.phone,
      region: form.region, bio: form.bio,
      specialty: form.specialty,
      status: 'pending',
    }]);
    setLoading(false);
    if (!error) setDone(true);
  };

  const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '11px 14px', fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
  const lbl = { display: 'block', fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' };

  if (done) return (
    <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', padding: '60px 0' }}>
      <div style={{ fontSize: 56, marginBottom: 20 }}>🎨</div>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: '#2b4a2b', marginBottom: 12 }}>Application Received!</h2>
      <p style={{ fontSize: 15, color: '#666', lineHeight: 1.8, maxWidth: 400, margin: '0 auto 24px' }}>
        Thank you <strong>{form.name}</strong>. Our team will review your application and contact you at <strong>{form.email}</strong> within 3–5 business days.
      </p>
      <a href="/" style={{ background: '#2b4a2b', color: '#fff', padding: '13px 32px', borderRadius: 4, textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>BACK TO HOME</a>
    </div>
  );

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 8 }}>Artisan Membership</p>
        <h1 style={{ fontSize: 34, fontWeight: 900, marginBottom: 14 }}>Sell Your Craft to the World</h1>
        <p style={{ fontSize: 15, color: '#666', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>Join 200+ verified Ghanaian artisans on Ghana Art Market. You keep <strong>80%</strong> of every sale. We handle payments, shipping, and global marketing.</p>
      </div>

      {/* Benefits strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 48 }}>
        {[
          { icon: '💰', title: '80% Payout', text: 'The fairest commission in the market. Paid within 7 days of delivery.' },
          { icon: '🌍', title: 'Global Reach', text: 'Reach buyers in 40+ countries. We handle international shipping.' },
          { icon: '📜', title: 'Certificate of Origin', text: 'Every product gets a signed authenticity certificate.' },
        ].map(b => (
          <div key={b.title} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 8, padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{b.icon}</div>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{b.title}</h3>
            <p style={{ fontSize: 12, color: '#888', lineHeight: 1.6 }}>{b.text}</p>
          </div>
        ))}
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32, gap: 0 }}>
        {['Personal Info', 'Your Craft', 'Final Step'].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: step > i + 1 ? '#27ae60' : step === i + 1 ? '#2b4a2b' : '#e0e0e0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 11, color: step === i + 1 ? '#2b4a2b' : '#aaa', fontWeight: step === i + 1 ? 700 : 400 }}>{s}</span>
            </div>
            {i < 2 && <div style={{ height: 2, flex: 1, background: step > i + 1 ? '#27ae60' : '#e0e0e0', marginBottom: 18 }} />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 8, padding: 36 }}>

        {/* Step 1 */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Personal Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={lbl}>Full Name *</label>
                <input style={inp} required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your full name" />
              </div>
              <div>
                <label style={lbl}>Email Address *</label>
                <input style={inp} type="email" required value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={lbl}>Phone Number</label>
                <input style={inp} value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+233 XX XXX XXXX" />
              </div>
              <div>
                <label style={lbl}>Region *</label>
                <select style={inp} required value={form.region} onChange={e => set('region', e.target.value)}>
                  <option value="">Select region…</option>
                  {REGIONS.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={lbl}>Short Bio *</label>
              <textarea style={{ ...inp, resize: 'vertical' }} rows={3} required value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Tell us about yourself and your craft tradition…" />
            </div>
            <button type="button" onClick={() => { if (form.name && form.email && form.region && form.bio) setStep(2); }} style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Next →
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Your Craft</h2>
            <div style={{ marginBottom: 20 }}>
              <label style={lbl}>Craft Categories * (select all that apply)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                {CRAFTS.map(c => (
                  <button type="button" key={c} onClick={() => toggleCraft(c)}
                    style={{ padding: '7px 14px', borderRadius: 20, border: form.specialty.includes(c) ? '2px solid #2b4a2b' : '1px solid #ddd', background: form.specialty.includes(c) ? '#2b4a2b' : '#fff', color: form.specialty.includes(c) ? '#fff' : '#555', fontSize: 12, fontWeight: form.specialty.includes(c) ? 700 : 400, cursor: 'pointer' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              <div>
                <label style={lbl}>Years of Experience</label>
                <input style={inp} type="number" min="1" value={form.years_experience} onChange={e => set('years_experience', e.target.value)} placeholder="e.g. 10" />
              </div>
              <div>
                <label style={lbl}>Instagram Handle</label>
                <input style={inp} value={form.ig_handle} onChange={e => set('ig_handle', e.target.value)} placeholder="@yourhandle" />
              </div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={lbl}>Website / Portfolio (optional)</label>
              <input style={inp} value={form.website} onChange={e => set('website', e.target.value)} placeholder="https://yoursite.com" />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={() => setStep(1)} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '12px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
              <button type="button" onClick={() => { if (form.specialty.length) setStep(3); }} style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Next →</button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Final Step</h2>
            <div style={{ marginBottom: 20 }}>
              <label style={lbl}>Why do you want to join Ghana Art Market? *</label>
              <textarea style={{ ...inp, resize: 'vertical' }} rows={4} required value={form.why_join} onChange={e => set('why_join', e.target.value)} placeholder="Tell us your motivation and what makes your craft unique…" />
            </div>

            {/* Summary card */}
            <div style={{ background: '#f9f7f4', border: '1px solid #eee', borderRadius: 8, padding: 20, marginBottom: 20 }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: '#555' }}>Application Summary</h4>
              <div style={{ fontSize: 13, color: '#444', lineHeight: 2 }}>
                <div><strong>Name:</strong> {form.name}</div>
                <div><strong>Email:</strong> {form.email}</div>
                <div><strong>Region:</strong> {form.region}</div>
                <div><strong>Crafts:</strong> {form.specialty.join(', ') || '—'}</div>
              </div>
            </div>

            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 24, cursor: 'pointer' }}>
              <input type="checkbox" required checked={form.agree} onChange={e => set('agree', e.target.checked)} style={{ marginTop: 2, flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: '#555', lineHeight: 1.6 }}>
                I confirm that all information provided is accurate and I agree to Ghana Art Market's <strong>Artisan Terms</strong> and <strong>Fair Trade Policy</strong>.
              </span>
            </label>

            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={() => setStep(2)} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '12px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
              <button type="submit" disabled={loading || !form.agree}
                style={{ background: loading ? '#ccc' : '#a08c5b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? 'SUBMITTING…' : 'SUBMIT APPLICATION'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
