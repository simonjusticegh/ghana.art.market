import { useState } from 'react';
import { supabase } from '../lib/supabase';

const REGIONS = ['Greater Accra','Ashanti','Volta','Eastern','Western','Central','Northern','Upper East','Upper West','Brong-Ahafo','Oti','Bono','Ahafo','Savannah','North East','Western North'];
const CRAFTS = ['Wood Carvings','Textiles & Kente','Metalwork','Jewelry','Pottery','Basket Weaving','Musical Instruments','Leather Goods','Painting','Beadwork','Other'];

export default function BecomeMemberPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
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
    setError('');
    const { error: err } = await supabase.from('artisan_applications').insert([{
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      region: form.region,
      bio: form.bio,
      specialty: form.specialty,
      years_experience: form.years_experience ? parseInt(form.years_experience) : null,
      ig_handle: form.ig_handle || null,
      website: form.website || null,
      why_join: form.why_join,
      status: 'pending',
    }]);
    setLoading(false);
    if (err) setError(err.message);
    else setDone(true);
  };

  const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '11px 14px', fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
  const lbl = { display: 'block', fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' };

  if (done) return (
    <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', padding: '60px 0' }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36 }}>✓</div>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: '#2b4a2b', marginBottom: 12 }}>Application Received!</h2>
      <p style={{ fontSize: 15, color: '#666', lineHeight: 1.8, maxWidth: 420, margin: '0 auto 8px' }}>
        Thank you, <strong>{form.name}</strong>. Your vendor application is now under review.
      </p>
      <p style={{ fontSize: 14, color: '#888', lineHeight: 1.7, maxWidth: 420, margin: '0 auto 32px' }}>
        Our team will assess your application and reach out to <strong>{form.email}</strong> within <strong>3–5 business days</strong>. If approved, you'll receive an invitation to complete your vendor profile and start listing your crafts.
      </p>
      <div style={{ background: '#f9f7f4', border: '1px solid #e0d8c8', borderRadius: 8, padding: '16px 24px', maxWidth: 360, margin: '0 auto 32px', textAlign: 'left' }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>What happens next</p>
        {[
          ['1', 'Application reviewed by our artisan committee'],
          ['2', 'You receive an approval email with onboarding link'],
          ['3', 'Complete your vendor profile & upload products'],
          ['4', 'Go live and start selling globally'],
        ].map(([n, t]) => (
          <div key={n} style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'flex-start' }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#2b4a2b', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{n}</div>
            <span style={{ fontSize: 13, color: '#555', lineHeight: 1.5 }}>{t}</span>
          </div>
        ))}
      </div>
      <a href="/" style={{ background: '#2b4a2b', color: '#fff', padding: '13px 32px', borderRadius: 4, textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>BACK TO HOME</a>
    </div>
  );

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 8 }}>Artisan Membership</p>
        <h1 style={{ fontSize: 34, fontWeight: 900, marginBottom: 14 }}>Sell Your Craft to the World</h1>
        <p style={{ fontSize: 15, color: '#666', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
          Join 200+ verified Ghanaian artisans on Ghana Art Market. You keep <strong>80%</strong> of every sale. We handle payments, shipping, and global marketing.
        </p>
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
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
        {['Personal Info', 'Your Craft', 'Final Step'].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: step > i + 1 ? '#27ae60' : step === i + 1 ? '#2b4a2b' : '#e0e0e0', color: step > i + 1 || step === i + 1 ? '#fff' : '#aaa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 11, color: step === i + 1 ? '#2b4a2b' : '#aaa', fontWeight: step === i + 1 ? 700 : 400 }}>{s}</span>
            </div>
            {i < 2 && <div style={{ height: 2, flex: 1, background: step > i + 1 ? '#27ae60' : '#e0e0e0', marginBottom: 18 }} />}
          </div>
        ))}
      </div>

      {error && (
        <div style={{ background: '#fdecea', border: '1px solid #ef9a9a', borderRadius: 6, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#c62828' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 8, padding: 36 }}>

        {/* Step 1 — Personal Info */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Personal Information</h2>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Tell us about yourself. This information will be reviewed by our team.</p>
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
              <textarea style={{ ...inp, resize: 'vertical' }} rows={4} required value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Tell us about yourself, your background, and your craft tradition…" />
            </div>
            <button type="button" onClick={() => { if (form.name && form.email && form.region && form.bio) setStep(2); }}
              style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Next →
            </button>
          </div>
        )}

        {/* Step 2 — Craft */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Your Craft</h2>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Help us understand your specialties and your online presence.</p>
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
              {form.specialty.length === 0 && <p style={{ fontSize: 12, color: '#e74c3c', marginTop: 6 }}>Please select at least one craft category</p>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              <div>
                <label style={lbl}>Years of Experience</label>
                <input style={inp} type="number" min="1" max="60" value={form.years_experience} onChange={e => set('years_experience', e.target.value)} placeholder="e.g. 10" />
              </div>
              <div>
                <label style={lbl}>Instagram Handle</label>
                <input style={inp} value={form.ig_handle} onChange={e => set('ig_handle', e.target.value)} placeholder="@yourhandle" />
              </div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={lbl}>Website / Portfolio (optional)</label>
              <input style={inp} type="url" value={form.website} onChange={e => set('website', e.target.value)} placeholder="https://yoursite.com" />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={() => setStep(1)} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '12px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
              <button type="button" onClick={() => { if (form.specialty.length) setStep(3); }}
                style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 3 — Final */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Final Step</h2>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Almost there. Tell us why you want to join and review your application.</p>
            <div style={{ marginBottom: 20 }}>
              <label style={lbl}>Why do you want to join Ghana Art Market? *</label>
              <textarea style={{ ...inp, resize: 'vertical' }} rows={4} required value={form.why_join} onChange={e => set('why_join', e.target.value)} placeholder="Tell us your motivation and what makes your craft unique…" />
            </div>

            {/* Summary */}
            <div style={{ background: '#f9f7f4', border: '1px solid #e0d8c8', borderRadius: 8, padding: 20, marginBottom: 20 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 12 }}>Application Summary</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 24px', fontSize: 13, color: '#444', lineHeight: 2 }}>
                <div><span style={{ color: '#999' }}>Name</span><br /><strong>{form.name}</strong></div>
                <div><span style={{ color: '#999' }}>Email</span><br /><strong>{form.email}</strong></div>
                <div><span style={{ color: '#999' }}>Region</span><br /><strong>{form.region}</strong></div>
                <div><span style={{ color: '#999' }}>Experience</span><br /><strong>{form.years_experience ? `${form.years_experience} years` : '—'}</strong></div>
                <div style={{ gridColumn: '1/-1' }}><span style={{ color: '#999' }}>Crafts</span><br /><strong>{form.specialty.join(', ') || '—'}</strong></div>
              </div>
            </div>

            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 24, cursor: 'pointer' }}>
              <input type="checkbox" required checked={form.agree} onChange={e => set('agree', e.target.checked)} style={{ marginTop: 3, flexShrink: 0, width: 16, height: 16 }} />
              <span style={{ fontSize: 13, color: '#555', lineHeight: 1.7 }}>
                I confirm that all information provided is accurate and I agree to Ghana Art Market's <strong>Artisan Terms</strong> and <strong>Fair Trade Policy</strong>. I understand my application will be reviewed before approval.
              </span>
            </label>

            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={() => setStep(2)} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '12px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
              <button type="submit" disabled={loading || !form.agree || !form.why_join}
                style={{ background: loading ? '#ccc' : '#a08c5b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', cursor: loading || !form.agree ? 'not-allowed' : 'pointer' }}>
                {loading ? 'SUBMITTING…' : 'SUBMIT APPLICATION'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
