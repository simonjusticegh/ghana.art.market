import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { supabase } from '../lib/supabase';

const REGIONS = ['Greater Accra','Ashanti','Volta','Eastern','Western','Central','Northern','Upper East','Upper West','Brong-Ahafo','Oti','Bono','Ahafo','Savannah','North East','Western North'];
const CRAFTS  = ['Wood Carvings','Textiles & Kente','Metalwork','Jewelry','Pottery','Basket Weaving','Musical Instruments','Leather Goods','Painting','Beadwork','Other'];
const PARTNER_TYPES = ['Gallery / Museum', 'International Distributor', 'Corporate Buyer', 'NGO / Fair Trade Organisation', 'Media / Press', 'Tourism & Hospitality', 'Other'];

const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '11px 14px', fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
const lbl = { display: 'block', fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' };

// ── Artisan (Vendor) Application ──────────────────────────────
function VendorForm({ prefillEmail, prefillName, onDone }) {
  const [step, setStep]     = useState(1);
  const [loading, setLoad]  = useState(false);
  const [error, setError]   = useState('');
  const [form, setForm]     = useState({
    name: prefillName || '', email: prefillEmail || '', phone: '', region: '', bio: '',
    specialty: [], years_experience: '', ig_handle: '', website: '', why_join: '', agree: false,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleCraft = c => set('specialty', form.specialty.includes(c) ? form.specialty.filter(x => x !== c) : [...form.specialty, c]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoad(true); setError('');
    const { error: err } = await supabase.from('artisan_applications').insert([{
      name: form.name, email: form.email, phone: form.phone || null,
      region: form.region, bio: form.bio, specialty: form.specialty,
      years_experience: form.years_experience ? parseInt(form.years_experience) : null,
      ig_handle: form.ig_handle || null, website: form.website || null,
      why_join: form.why_join, status: 'pending',
    }]);
    setLoad(false);
    if (err) setError(err.message);
    else onDone({ name: form.name, email: form.email });
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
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

      {error && <div style={{ background: '#fdecea', border: '1px solid #ef9a9a', borderRadius: 6, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#c62828' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 8, padding: 36 }}>

        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Personal Information</h2>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Tell us about yourself. Our team will review your application.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div><label style={lbl}>Full Name *</label><input style={inp} required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your full name" /></div>
              <div><label style={lbl}>Email Address *</label><input style={inp} type="email" required value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" /></div>
              <div><label style={lbl}>Phone Number</label><input style={inp} value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+233 XX XXX XXXX" /></div>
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
              <textarea style={{ ...inp, resize: 'vertical' }} rows={4} required value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Tell us about yourself and your craft tradition…" />
            </div>
            <button type="button" onClick={() => { if (form.name && form.email && form.region && form.bio) setStep(2); }}
              style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Next →</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Your Craft</h2>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Help us understand your specialties and online presence.</p>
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
              {form.specialty.length === 0 && <p style={{ fontSize: 12, color: '#e74c3c', marginTop: 6 }}>Select at least one category</p>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              <div><label style={lbl}>Years of Experience</label><input style={inp} type="number" min="1" max="60" value={form.years_experience} onChange={e => set('years_experience', e.target.value)} placeholder="e.g. 10" /></div>
              <div><label style={lbl}>Instagram Handle</label><input style={inp} value={form.ig_handle} onChange={e => set('ig_handle', e.target.value)} placeholder="@yourhandle" /></div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={lbl}>Website / Portfolio (optional)</label>
              <input style={inp} type="url" value={form.website} onChange={e => set('website', e.target.value)} placeholder="https://yoursite.com" />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={() => setStep(1)} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '12px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
              <button type="button" onClick={() => { if (form.specialty.length) setStep(3); }} style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Next →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Final Step</h2>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Almost there. Tell us why you want to join and review your summary.</p>
            <div style={{ marginBottom: 20 }}>
              <label style={lbl}>Why do you want to join Ghana Art Market? *</label>
              <textarea style={{ ...inp, resize: 'vertical' }} rows={4} required value={form.why_join} onChange={e => set('why_join', e.target.value)} placeholder="Tell us your motivation and what makes your craft unique…" />
            </div>
            <div style={{ background: '#f9f7f4', border: '1px solid #e0d8c8', borderRadius: 8, padding: 20, marginBottom: 20 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 12 }}>Summary</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 24px', fontSize: 13, color: '#444', lineHeight: 2 }}>
                <div><span style={{ color: '#999' }}>Name</span><br /><strong>{form.name}</strong></div>
                <div><span style={{ color: '#999' }}>Region</span><br /><strong>{form.region}</strong></div>
                <div style={{ gridColumn: '1/-1' }}><span style={{ color: '#999' }}>Crafts</span><br /><strong>{form.specialty.join(', ') || '—'}</strong></div>
              </div>
            </div>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 24, cursor: 'pointer' }}>
              <input type="checkbox" required checked={form.agree} onChange={e => set('agree', e.target.checked)} style={{ marginTop: 3, flexShrink: 0, width: 16, height: 16 }} />
              <span style={{ fontSize: 13, color: '#555', lineHeight: 1.7 }}>I confirm all information is accurate and agree to Ghana Art Market's <strong>Artisan Terms</strong> and <strong>Fair Trade Policy</strong>.</span>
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

// ── Partner Application ────────────────────────────────────────
function PartnerForm({ prefillEmail, prefillName, onDone }) {
  const [loading, setLoad]  = useState(false);
  const [error, setError]   = useState('');
  const [form, setForm]     = useState({
    org_name: '', contact_name: prefillName || '', email: prefillEmail || '',
    phone: '', partner_type: '', country: '', website: '',
    description: '', how_partner: '', agree: false,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoad(true); setError('');
    const { error: err } = await supabase.from('partner_applications').insert([{
      org_name: form.org_name, contact_name: form.contact_name,
      email: form.email, phone: form.phone || null,
      partner_type: form.partner_type, country: form.country,
      website: form.website || null, description: form.description,
      how_partner: form.how_partner, status: 'pending',
    }]);
    setLoad(false);
    if (err) setError(err.message);
    else onDone({ name: form.contact_name || form.org_name, email: form.email });
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 8, padding: 36, maxWidth: 700, margin: '0 auto' }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Partner Application</h2>
      <p style={{ fontSize: 13, color: '#888', marginBottom: 28 }}>Tell us about your organisation. We'll be in touch within 5 business days.</p>

      {error && <div style={{ background: '#fdecea', border: '1px solid #ef9a9a', borderRadius: 6, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#c62828' }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div><label style={lbl}>Organisation Name *</label><input style={inp} required value={form.org_name} onChange={e => set('org_name', e.target.value)} placeholder="Your organisation" /></div>
        <div><label style={lbl}>Contact Name *</label><input style={inp} required value={form.contact_name} onChange={e => set('contact_name', e.target.value)} placeholder="Your full name" /></div>
        <div><label style={lbl}>Email Address *</label><input style={inp} type="email" required value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@org.com" /></div>
        <div><label style={lbl}>Phone</label><input style={inp} value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+1 XXX XXX XXXX" /></div>
        <div>
          <label style={lbl}>Partnership Type *</label>
          <select style={inp} required value={form.partner_type} onChange={e => set('partner_type', e.target.value)}>
            <option value="">Select type…</option>
            {PARTNER_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div><label style={lbl}>Country *</label><input style={inp} required value={form.country} onChange={e => set('country', e.target.value)} placeholder="e.g. United Kingdom" /></div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={lbl}>Website</label>
        <input style={inp} type="url" value={form.website} onChange={e => set('website', e.target.value)} placeholder="https://yourorg.com" />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={lbl}>About Your Organisation *</label>
        <textarea style={{ ...inp, resize: 'vertical' }} rows={3} required value={form.description} onChange={e => set('description', e.target.value)} placeholder="Brief description of what your organisation does…" />
      </div>
      <div style={{ marginBottom: 24 }}>
        <label style={lbl}>How Would You Like to Partner With Us? *</label>
        <textarea style={{ ...inp, resize: 'vertical' }} rows={4} required value={form.how_partner} onChange={e => set('how_partner', e.target.value)} placeholder="Describe your vision for the partnership, what you're looking for, and how we can mutually benefit…" />
      </div>
      <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 24, cursor: 'pointer' }}>
        <input type="checkbox" required checked={form.agree} onChange={e => set('agree', e.target.checked)} style={{ marginTop: 3, flexShrink: 0, width: 16, height: 16 }} />
        <span style={{ fontSize: 13, color: '#555', lineHeight: 1.7 }}>I confirm all information is accurate and agree to Ghana Art Market's <strong>Partner Terms</strong>.</span>
      </label>
      <button type="submit" disabled={loading || !form.agree}
        style={{ background: loading ? '#ccc' : '#1a2e1a', color: '#fff', border: 'none', padding: '13px 36px', borderRadius: 4, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', cursor: loading || !form.agree ? 'not-allowed' : 'pointer' }}>
        {loading ? 'SUBMITTING…' : 'SUBMIT PARTNERSHIP ENQUIRY'}
      </button>
    </form>
  );
}

// ── Success screen ─────────────────────────────────────────────
function SuccessScreen({ name, email, type }) {
  return (
    <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', padding: '60px 0' }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36 }}>✓</div>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: '#2b4a2b', marginBottom: 12 }}>
        {type === 'vendor' ? 'Application Received!' : 'Enquiry Received!'}
      </h2>
      <p style={{ fontSize: 15, color: '#666', lineHeight: 1.8, maxWidth: 420, margin: '0 auto 8px' }}>
        Thank you, <strong>{name}</strong>.
      </p>
      <p style={{ fontSize: 14, color: '#888', lineHeight: 1.7, maxWidth: 420, margin: '0 auto 32px' }}>
        {type === 'vendor'
          ? <>Our artisan committee will review your application and reach out to <strong>{email}</strong> within 3–5 business days. If approved, you'll receive an invitation to complete your vendor profile.</>
          : <>Our partnerships team will review your enquiry and reach out to <strong>{email}</strong> within 5 business days to discuss next steps.</>
        }
      </p>
      <div style={{ background: '#f9f7f4', border: '1px solid #e0d8c8', borderRadius: 8, padding: '16px 24px', maxWidth: 360, margin: '0 auto 32px', textAlign: 'left' }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>What happens next</p>
        {(type === 'vendor'
          ? ['Application reviewed by our committee', 'Approval email with onboarding link', 'Complete your vendor profile', 'Go live and start selling globally']
          : ['Enquiry reviewed by our team', 'Partnership call scheduled', 'Terms & agreement signed', 'Partnership goes live']
        ).map((t, n) => (
          <div key={n} style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'flex-start' }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#2b4a2b', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{n + 1}</div>
            <span style={{ fontSize: 13, color: '#555', lineHeight: 1.5 }}>{t}</span>
          </div>
        ))}
      </div>
      <a href="/" style={{ background: '#2b4a2b', color: '#fff', padding: '13px 32px', borderRadius: 4, textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>BACK TO HOME</a>
    </div>
  );
}

// ── Landing: choose Vendor or Partner ─────────────────────────
function Landing({ userInfo, onChoose }) {
  return (
    <div style={{ maxWidth: 780, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        {userInfo ? (
          <>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 8 }}>Welcome back, {userInfo.name?.split(' ')[0]}</p>
            <h1 style={{ fontSize: 34, fontWeight: 900, marginBottom: 14 }}>How Would You Like to Join?</h1>
            <p style={{ fontSize: 15, color: '#666', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>Choose the membership type that fits you best. Your account details will be pre-filled.</p>
          </>
        ) : (
          <>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 8 }}>Membership</p>
            <h1 style={{ fontSize: 34, fontWeight: 900, marginBottom: 14 }}>Become Part of Ghana Art Market</h1>
            <p style={{ fontSize: 15, color: '#666', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>We have two ways to join our growing community of artisans, buyers, and partners. Choose the path that fits you.</p>
          </>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 48 }}>
        {/* Vendor card */}
        <div style={{ background: '#fff', border: '2px solid rgba(0,0,0,0.07)', borderRadius: 12, padding: 36, display: 'flex', flexDirection: 'column', transition: 'border-color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.borderColor = '#2b4a2b'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)'}>
          <div style={{ width: 56, height: 56, borderRadius: 12, background: '#f0f4f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 20 }}>🏺</div>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>Become a Vendor</h2>
          <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7, marginBottom: 20, flex: 1 }}>
            Are you a Ghanaian artisan? Sell your handcrafted work to buyers in 40+ countries. Keep <strong>80%</strong> of every sale. We handle payments, shipping, and global marketing.
          </p>
          <div style={{ marginBottom: 24 }}>
            {['80% payout on every sale', 'Certificates of authenticity', 'Global marketplace exposure', 'Dedicated artisan support'].map(b => (
              <div key={b} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, fontSize: 13, color: '#444' }}>
                <span style={{ color: '#27ae60', fontWeight: 700 }}>✓</span> {b}
              </div>
            ))}
          </div>
          <button onClick={() => onChoose('vendor')}
            style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '13px 24px', borderRadius: 6, fontSize: 14, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
            Apply as Vendor →
          </button>
        </div>

        {/* Partner card */}
        <div style={{ background: '#fff', border: '2px solid rgba(0,0,0,0.07)', borderRadius: 12, padding: 36, display: 'flex', flexDirection: 'column', transition: 'border-color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.borderColor = '#1a2e1a'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)'}>
          <div style={{ width: 56, height: 56, borderRadius: 12, background: '#f5f4f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 20 }}>🤝</div>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>Become a Partner</h2>
          <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7, marginBottom: 20, flex: 1 }}>
            Are you a gallery, distributor, corporate buyer, or NGO? Partner with us to bring authentic Ghanaian craft to your network, exhibitions, or supply chain.
          </p>
          <div style={{ marginBottom: 24 }}>
            {['Curated product selection', 'Wholesale & bulk pricing', 'Co-branded marketing options', 'Direct artisan introductions'].map(b => (
              <div key={b} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, fontSize: 13, color: '#444' }}>
                <span style={{ color: '#a08c5b', fontWeight: 700 }}>✓</span> {b}
              </div>
            ))}
          </div>
          <button onClick={() => onChoose('partner')}
            style={{ background: '#1a2e1a', color: '#fff', border: 'none', padding: '13px 24px', borderRadius: 6, fontSize: 14, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
            Apply as Partner →
          </button>
        </div>
      </div>

      {!userInfo && (
        <div style={{ textAlign: 'center', fontSize: 13, color: '#888' }}>
          Already have an account?{' '}
          <Link to="/login?redirect=/become-a-member" style={{ color: '#2b4a2b', fontWeight: 700, textDecoration: 'none' }}>Sign in</Link>
          {' '}to have your details pre-filled.
        </div>
      )}
    </div>
  );
}

// ── Admin view ─────────────────────────────────────────────────
function AdminView({ name }) {
  return (
    <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center', padding: '60px 0' }}>
      <div style={{ fontSize: 48, marginBottom: 20 }}>🛡️</div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: '#2b4a2b', marginBottom: 12 }}>You're an Admin, {name?.split(' ')[0]}</h2>
      <p style={{ fontSize: 14, color: '#666', lineHeight: 1.8, maxWidth: 380, margin: '0 auto 32px' }}>
        Vendor and partner applications are managed from your admin dashboard. You can review pending applications, approve vendors, and manage partnerships there.
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <Link to="/admin/artisans" style={{ background: '#2b4a2b', color: '#fff', padding: '12px 28px', borderRadius: 4, textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.06em' }}>
          View Applications
        </Link>
        <Link to="/admin/dashboard" style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '12px 28px', borderRadius: 4, textDecoration: 'none', fontSize: 13, fontWeight: 700 }}>
          Dashboard
        </Link>
      </div>
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────
export default function BecomeMemberPage() {
  const { userInfo } = useSelector(s => s.user);
  const [view, setView]   = useState('landing'); // landing | vendor | partner
  const [done, setDone]   = useState(null);      // { name, email, type }

  if (done) return <SuccessScreen {...done} />;

  // Admin sees a special view
  if (userInfo?.isAdmin) return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <AdminView name={userInfo.name} />
    </div>
  );

  if (view === 'vendor') return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <button onClick={() => setView('landing')} style={{ background: 'none', border: 'none', color: '#a08c5b', fontSize: 13, fontWeight: 600, cursor: 'pointer', padding: 0, marginBottom: 28 }}>← Back</button>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 8 }}>Vendor Application</p>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 10 }}>Sell Your Craft to the World</h1>
        <p style={{ fontSize: 14, color: '#666', maxWidth: 460, margin: '0 auto', lineHeight: 1.7 }}>Join 200+ verified Ghanaian artisans. Keep <strong>80%</strong> of every sale.</p>
      </div>
      <VendorForm
        prefillEmail={userInfo?.email}
        prefillName={userInfo?.name}
        onDone={({ name, email }) => setDone({ name, email, type: 'vendor' })}
      />
    </div>
  );

  if (view === 'partner') return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <button onClick={() => setView('landing')} style={{ background: 'none', border: 'none', color: '#a08c5b', fontSize: 13, fontWeight: 600, cursor: 'pointer', padding: 0, marginBottom: 28 }}>← Back</button>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 8 }}>Partner Application</p>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 10 }}>Partner With Ghana Art Market</h1>
        <p style={{ fontSize: 14, color: '#666', maxWidth: 460, margin: '0 auto', lineHeight: 1.7 }}>Galleries, distributors, NGOs and corporate buyers — let's work together.</p>
      </div>
      <PartnerForm
        prefillEmail={userInfo?.email}
        prefillName={userInfo?.name}
        onDone={({ name, email }) => setDone({ name, email, type: 'partner' })}
      />
    </div>
  );

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <Landing userInfo={userInfo} onChoose={setView} />
    </div>
  );
}
