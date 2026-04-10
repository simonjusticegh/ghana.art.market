import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

const REGIONS = ['Greater Accra','Ashanti','Volta','Eastern','Western','Central','Northern','Upper East','Upper West','Brong-Ahafo','Oti','Bono','Ahafo','Savannah','North East','Western North'];
const CRAFTS = ['Wood Carvings','Textiles & Kente','Metalwork','Jewelry','Pottery','Basket Weaving','Musical Instruments','Leather Goods','Painting','Beadwork','Other'];

// ── Shared styles ──────────────────────────────────────────────
const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '10px 12px', fontSize: 13, boxSizing: 'border-box', fontFamily: 'inherit', background: '#fafafa', outline: 'none' };
const lbl = { display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' };

const STATUS_STYLE = {
  pending:  { bg: '#fff3e0', color: '#e65100' },
  approved: { bg: '#e8f5e9', color: '#2e7d32' },
  rejected: { bg: '#fce4ec', color: '#c62828' },
  active:   { bg: '#e8f5e9', color: '#2e7d32' },
  inactive: { bg: '#f5f5f5', color: '#757575' },
};

function Badge({ status }) {
  const s = STATUS_STYLE[status] || STATUS_STYLE.inactive;
  return (
    <span style={{ fontSize: 11, fontWeight: 700, background: s.bg, color: s.color, padding: '2px 9px', borderRadius: 20, textTransform: 'capitalize', whiteSpace: 'nowrap' }}>
      {status}
    </span>
  );
}

// ── Application detail panel ───────────────────────────────────
function ApplicationDetail({ app, onBack, onApprove, onReject }) {
  const [rejectMode, setRejectMode] = useState(false);
  const [reason, setReason]         = useState('');

  return (
    <div>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#FFD700', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 20, padding: 0 }}>← Back to Applications</button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{app.name}</h2>
          <p style={{ fontSize: 13, color: '#888' }}>Application submitted {new Date(app.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
        <Badge status={app.status} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {[
          ['Email', app.email],
          ['Phone', app.phone || '—'],
          ['Region', app.region],
          ['Experience', app.years_experience ? `${app.years_experience} years` : '—'],
          ['Instagram', app.ig_handle || '—'],
          ['Website', app.website || '—'],
        ].map(([k, v]) => (
          <div key={k} style={{ background: '#fff', border: '1px solid #eee', borderRadius: 6, padding: '14px 18px' }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{k}</p>
            <p style={{ fontSize: 14, color: '#333', wordBreak: 'break-all' }}>{v}</p>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 6, padding: '14px 18px', marginBottom: 16 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Craft Specialties</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(app.specialty || []).map(c => (
            <span key={c} style={{ background: '#f0f4f0', color: '#2b4a2b', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 20 }}>{c}</span>
          ))}
        </div>
      </div>

      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 6, padding: '14px 18px', marginBottom: 16 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Bio</p>
        <p style={{ fontSize: 14, color: '#444', lineHeight: 1.8 }}>{app.bio}</p>
      </div>

      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 6, padding: '14px 18px', marginBottom: 28 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Why They Want to Join</p>
        <p style={{ fontSize: 14, color: '#444', lineHeight: 1.8 }}>{app.why_join}</p>
      </div>

      {app.status === 'pending' && !rejectMode && (
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => onApprove(app)}
            style={{ background: '#27ae60', color: '#fff', border: 'none', padding: '11px 28px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Approve & Create Profile
          </button>
          <button onClick={() => setRejectMode(true)}
            style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '11px 22px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Reject
          </button>
        </div>
      )}

      {app.status === 'rejected' && app.rejection_reason && (
        <div style={{ background: '#fce4ec', borderRadius: 6, padding: '14px 18px' }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#c62828', marginBottom: 4 }}>REJECTION REASON</p>
          <p style={{ fontSize: 13, color: '#555' }}>{app.rejection_reason}</p>
        </div>
      )}

      {rejectMode && (
        <div style={{ background: '#fff', border: '1px solid #f5c6cb', borderRadius: 8, padding: 20 }}>
          <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#c62828' }}>Reject this application</p>
          <textarea value={reason} onChange={e => setReason(e.target.value)} rows={3} placeholder="Reason for rejection (will be recorded internally)…"
            style={{ ...inp, marginBottom: 14, resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setRejectMode(false)} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '9px 20px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
            <button onClick={() => onReject(app.id, reason)}
              style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '9px 22px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Confirm Rejection
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Vendor profile creation / edit form ───────────────────────
function VendorProfileForm({ prefill, onBack, onSaved }) {
  const navigate = useNavigate();
  const isNew = !prefill?.artisan_id;
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [profile, setProfile] = useState({
    name: prefill?.name || '',
    email: prefill?.email || '',
    phone: prefill?.phone || '',
    region: prefill?.region || '',
    bio: prefill?.bio || '',
    specialty: prefill?.specialty || [],
    ig_handle: prefill?.ig_handle || '',
    website: prefill?.website || '',
    profile_image: '',
    banner_image: '',
    years_experience: prefill?.years_experience || '',
    payout_rate: 80,
    status: 'active',
  });

  const set = (k, v) => setProfile(p => ({ ...p, [k]: v }));
  const toggleCraft = c => set('specialty', profile.specialty.includes(c) ? profile.specialty.filter(x => x !== c) : [...profile.specialty, c]);

  useEffect(() => {
    if (!isNew && prefill?.artisan_id) {
      setProductsLoading(true);
      supabase.from('products').select('id,name,price,stock,status,images').eq('artisan_id', prefill.artisan_id).order('created_at', { ascending: false })
        .then(({ data }) => { setProducts(data || []); setProductsLoading(false); });
    }
  }, [isNew, prefill?.artisan_id]);

  const handleSave = async () => {
    setLoading(true);
    let artisanId = prefill?.artisan_id;

    const payload = {
      name: profile.name,
      email: profile.email,
      phone: profile.phone || null,
      region: profile.region,
      bio: profile.bio,
      specialty: profile.specialty,
      ig_handle: profile.ig_handle || null,
      website: profile.website || null,
      profile_image: profile.profile_image || null,
      banner_image: profile.banner_image || null,
      years_experience: profile.years_experience ? parseInt(profile.years_experience) : null,
      payout_rate: profile.payout_rate,
      status: profile.status,
    };

    if (isNew) {
      const { data, error } = await supabase.from('artisans').insert([payload]).select().single();
      if (error) { toast.error(error.message); setLoading(false); return; }
      artisanId = data.id;
    } else {
      const { error } = await supabase.from('artisans').update(payload).eq('id', artisanId);
      if (error) { toast.error(error.message); setLoading(false); return; }
    }

    // Mark application as approved if this came from an application
    if (prefill?.application_id) {
      await supabase.from('artisan_applications')
        .update({ status: 'approved', artisan_id: artisanId })
        .eq('id', prefill.application_id);
    }

    setLoading(false);
    toast.success(isNew ? 'Vendor profile created!' : 'Profile updated!');
    onSaved();
  };

  return (
    <div>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#FFD700', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 20, padding: 0 }}>
        ← Back
      </button>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>{isNew ? 'Create Vendor Profile' : 'Edit Vendor Profile'}</h2>
        {isNew && (
          <div style={{ background: '#e8f5e9', border: '1px solid #a5d6a7', borderRadius: 6, padding: '8px 16px' }}>
            <p style={{ fontSize: 12, color: '#2e7d32', fontWeight: 600 }}>Pre-filled from application — review and confirm</p>
          </div>
        )}
      </div>

      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 8, padding: 28 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 20 }}>Basic Information</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div><label style={lbl}>Full Name *</label><input style={inp} required value={profile.name} onChange={e => set('name', e.target.value)} /></div>
          <div><label style={lbl}>Email Address *</label><input style={inp} type="email" required value={profile.email} onChange={e => set('email', e.target.value)} /></div>
          <div><label style={lbl}>Phone</label><input style={inp} value={profile.phone} onChange={e => set('phone', e.target.value)} /></div>
          <div>
            <label style={lbl}>Region *</label>
            <select style={inp} value={profile.region} onChange={e => set('region', e.target.value)}>
              <option value="">Select region…</option>
              {REGIONS.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div><label style={lbl}>Instagram Handle</label><input style={inp} value={profile.ig_handle} onChange={e => set('ig_handle', e.target.value)} placeholder="@handle" /></div>
          <div><label style={lbl}>Website</label><input style={inp} value={profile.website} onChange={e => set('website', e.target.value)} placeholder="https://…" /></div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={lbl}>Bio *</label>
          <textarea style={{ ...inp, resize: 'vertical' }} rows={4} value={profile.bio} onChange={e => set('bio', e.target.value)} />
        </div>

        <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 20, marginTop: 8, marginBottom: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Media</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={lbl}>Profile Image URL</label>
              <input style={inp} value={profile.profile_image} onChange={e => set('profile_image', e.target.value)} placeholder="https://…" />
              {profile.profile_image && <img src={profile.profile_image} alt="" style={{ width: 60, height: 60, borderRadius: '50%', objectFit: 'cover', marginTop: 8, border: '2px solid #eee' }} />}
            </div>
            <div>
              <label style={lbl}>Banner Image URL</label>
              <input style={inp} value={profile.banner_image} onChange={e => set('banner_image', e.target.value)} placeholder="https://…" />
              {profile.banner_image && <img src={profile.banner_image} alt="" style={{ width: '100%', height: 60, objectFit: 'cover', borderRadius: 4, marginTop: 8, border: '1px solid #eee' }} />}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 20, marginBottom: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Craft & Terms</p>
          <div style={{ marginBottom: 16 }}>
            <label style={lbl}>Craft Specialties *</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
              {CRAFTS.map(c => (
                <button type="button" key={c} onClick={() => toggleCraft(c)}
                  style={{ padding: '6px 12px', borderRadius: 20, border: profile.specialty.includes(c) ? '2px solid #2b4a2b' : '1px solid #ddd', background: profile.specialty.includes(c) ? '#2b4a2b' : '#fff', color: profile.specialty.includes(c) ? '#fff' : '#555', fontSize: 12, fontWeight: profile.specialty.includes(c) ? 700 : 400, cursor: 'pointer' }}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <div>
              <label style={lbl}>Years Experience</label>
              <input style={inp} type="number" min="1" value={profile.years_experience} onChange={e => set('years_experience', e.target.value)} />
            </div>
            <div>
              <label style={lbl}>Payout Rate (%)</label>
              <input style={inp} type="number" min="50" max="95" value={profile.payout_rate} onChange={e => set('payout_rate', parseInt(e.target.value))} />
            </div>
            <div>
              <label style={lbl}>Status</label>
              <select style={inp} value={profile.status} onChange={e => set('status', e.target.value)}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, paddingTop: 8 }}>
          <button onClick={onBack} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '11px 22px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
          <button onClick={handleSave} disabled={loading || !profile.name || !profile.email || !profile.region}
            style={{ background: loading ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '11px 28px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? 'Saving…' : isNew ? 'Create Profile & Approve' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Products section — only shown for existing vendors */}
      {!isNew && (
        <div style={{ marginTop: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>Products by {profile.name || 'this vendor'}</h3>
              <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{products.length} product{products.length !== 1 ? 's' : ''} listed</p>
            </div>
            <button
              onClick={() => navigate(`/admin/products/new?artisan_id=${prefill.artisan_id}`)}
              style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
              + Add Product
            </button>
          </div>

          {productsLoading ? (
            <p style={{ color: '#aaa', fontSize: 13 }}>Loading products…</p>
          ) : products.length === 0 ? (
            <div style={{ background: '#fff', border: '2px dashed #ddd', borderRadius: 8, padding: '32px 24px', textAlign: 'center' }}>
              <p style={{ fontSize: 32, marginBottom: 10 }}>📦</p>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#555', marginBottom: 6 }}>No products yet</p>
              <p style={{ fontSize: 13, color: '#888', marginBottom: 18 }}>Click "Add Product" to list the first product for this vendor.</p>
              <button onClick={() => navigate(`/admin/products/new?artisan_id=${prefill.artisan_id}`)}
                style={{ background: '#a08c5b', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Add First Product
              </button>
            </div>
          ) : (
            <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#f9f9f9' }}>
                  <tr>
                    {['Product', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={p.id} style={{ borderTop: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                      <td style={{ padding: '12px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          {p.images?.[0] && <img src={p.images[0]} alt="" style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }} />}
                          <span style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#2b4a2b' }}>${Number(p.price).toFixed(2)}</td>
                      <td style={{ padding: '12px 14px', fontSize: 13, color: p.stock === 0 ? '#c62828' : p.stock < 5 ? '#e65100' : '#333', fontWeight: 600 }}>{p.stock}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <span style={{ fontSize: 11, fontWeight: 700, background: p.status === 'active' ? '#e8f5e9' : '#f5f5f5', color: p.status === 'active' ? '#2e7d32' : '#888', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{p.status}</span>
                      </td>
                      <td style={{ padding: '12px 14px' }}>
                        <button onClick={() => navigate(`/admin/products/edit/${p.id}`)}
                          style={{ background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '4px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────
export default function ArtisanManagement() {
  const [tab, setTab]               = useState('applications');
  const [applications, setApps]     = useState([]);
  const [artisans, setArtisans]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [appFilter, setAppFilter]   = useState('pending');
  const [artisanFilter, setAF]      = useState('all');
  const [view, setView]             = useState(null); // { type: 'app-detail' | 'profile-form', data }

  const loadApps = async () => {
    const { data } = await supabase.from('artisan_applications').select('*').order('created_at', { ascending: false });
    setApps(data || []);
  };

  const loadArtisans = async () => {
    const { data } = await supabase.from('artisans').select('*').order('created_at', { ascending: false });
    setArtisans(data || []);
  };

  const load = async () => {
    setLoading(true);
    await Promise.all([loadApps(), loadArtisans()]);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleReject = async (id, reason) => {
    const { error } = await supabase.from('artisan_applications').update({ status: 'rejected', rejection_reason: reason || null }).eq('id', id);
    if (error) { toast.error('Failed to reject'); return; }
    toast.success('Application rejected');
    await loadApps();
    setView(null);
  };

  const handleApprove = (app) => {
    setView({
      type: 'profile-form',
      data: {
        application_id: app.id,
        name: app.name, email: app.email, phone: app.phone,
        region: app.region, bio: app.bio, specialty: app.specialty,
        ig_handle: app.ig_handle, website: app.website,
        years_experience: app.years_experience,
      },
    });
  };

  const handleArtisanStatusUpdate = async (id, status) => {
    const { error } = await supabase.from('artisans').update({ status }).eq('id', id);
    if (error) toast.error('Update failed');
    else { toast.success('Status updated'); setArtisans(a => a.map(x => x.id === id ? { ...x, status } : x)); }
  };

  // ── Routed views ──
  if (view?.type === 'app-detail') return (
    <ApplicationDetail
      app={view.data}
      onBack={() => setView(null)}
      onApprove={handleApprove}
      onReject={async (id, reason) => { await handleReject(id, reason); }}
    />
  );

  if (view?.type === 'profile-form') return (
    <VendorProfileForm
      prefill={view.data}
      onBack={() => setView(null)}
      onSaved={async () => { await load(); setView(null); setTab('vendors'); }}
    />
  );

  // ── Main view ──
  const filteredApps    = appFilter === 'all' ? applications : applications.filter(a => a.status === appFilter);
  const filteredArtisans = artisanFilter === 'all' ? artisans : artisans.filter(a => a.status === artisanFilter);
  const pendingCount    = applications.filter(a => a.status === 'pending').length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Artisan / Vendor Management</h2>
        <button onClick={() => setView({ type: 'profile-form', data: {} })}
          style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 20px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
          + Add Vendor
        </button>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Pending Applications', value: applications.filter(a => a.status === 'pending').length, color: '#e67e22' },
          { label: 'Approved Applications', value: applications.filter(a => a.status === 'approved').length, color: '#27ae60' },
          { label: 'Active Vendors', value: artisans.filter(a => a.status === 'active').length, color: '#2b4a2b' },
          { label: 'Inactive Vendors', value: artisans.filter(a => a.status === 'inactive').length, color: '#95a5a6' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 24, fontWeight: 700, color }}>{loading ? '…' : value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Tab navigation */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid #eee', marginBottom: 24 }}>
        {[
          { key: 'applications', label: 'Applications', badge: pendingCount },
          { key: 'vendors', label: 'Active Vendors' },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            style={{ background: 'none', border: 'none', borderBottom: tab === t.key ? '2px solid #2b4a2b' : '2px solid transparent', marginBottom: -2, padding: '10px 20px', fontSize: 14, fontWeight: tab === t.key ? 700 : 400, color: tab === t.key ? '#2b4a2b' : '#888', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            {t.label}
            {t.badge > 0 && (
              <span style={{ background: '#e67e22', color: '#fff', fontSize: 11, fontWeight: 700, borderRadius: '50%', width: 20, height: 20, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{t.badge}</span>
            )}
          </button>
        ))}
      </div>

      {/* ── Applications tab ── */}
      {tab === 'applications' && (
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            {['pending', 'approved', 'rejected', 'all'].map(f => (
              <button key={f} onClick={() => setAppFilter(f)}
                style={{ padding: '6px 14px', border: appFilter === f ? '2px solid #1a1a2e' : '1px solid #ddd', borderRadius: 20, background: appFilter === f ? '#1a1a2e' : '#fff', color: appFilter === f ? '#fff' : '#555', fontSize: 12, fontWeight: appFilter === f ? 700 : 400, cursor: 'pointer', textTransform: 'capitalize' }}>
                {f}
              </button>
            ))}
          </div>

          {loading ? <p style={{ color: '#aaa', padding: 20 }}>Loading…</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filteredApps.map(app => (
                <div key={app.id} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', border: '1px solid #eee', display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer' }}
                  onClick={() => setView({ type: 'app-detail', data: app })}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#a08c5b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>{app.name?.charAt(0)}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 3 }}>
                      <span style={{ fontSize: 14, fontWeight: 700 }}>{app.name}</span>
                      <Badge status={app.status} />
                    </div>
                    <p style={{ fontSize: 12, color: '#666', marginBottom: 2 }}>{app.email} · {app.region}</p>
                    <p style={{ fontSize: 12, color: '#aaa' }}>{(app.specialty || []).join(', ')}</p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{ fontSize: 11, color: '#bbb' }}>{new Date(app.created_at).toLocaleDateString('en-GB')}</p>
                    <p style={{ fontSize: 12, color: '#a08c5b', fontWeight: 600, marginTop: 4 }}>View →</p>
                  </div>
                </div>
              ))}
              {filteredApps.length === 0 && <p style={{ color: '#aaa', textAlign: 'center', padding: 28 }}>No {appFilter} applications.</p>}
            </div>
          )}
        </div>
      )}

      {/* ── Active Vendors tab ── */}
      {tab === 'vendors' && (
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            {['all', 'active', 'pending', 'inactive'].map(f => (
              <button key={f} onClick={() => setAF(f)}
                style={{ padding: '6px 14px', border: artisanFilter === f ? '2px solid #1a1a2e' : '1px solid #ddd', borderRadius: 20, background: artisanFilter === f ? '#1a1a2e' : '#fff', color: artisanFilter === f ? '#fff' : '#555', fontSize: 12, fontWeight: artisanFilter === f ? 700 : 400, cursor: 'pointer', textTransform: 'capitalize' }}>
                {f}
              </button>
            ))}
          </div>

          {loading ? <p style={{ color: '#aaa', padding: 20 }}>Loading…</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filteredArtisans.map(a => (
                <div key={a.id} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', border: '1px solid #eee', display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: a.profile_image ? 'transparent' : '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, flexShrink: 0, overflow: 'hidden' }}>
                    {a.profile_image ? <img src={a.profile_image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : a.name?.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 3 }}>
                      <span style={{ fontSize: 14, fontWeight: 700 }}>{a.name}</span>
                      <Badge status={a.status} />
                    </div>
                    <p style={{ fontSize: 12, color: '#666', marginBottom: 2 }}>{a.email} · {a.region}</p>
                    <p style={{ fontSize: 12, color: '#aaa' }}>{(a.specialty || []).join(', ')}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0, flexWrap: 'wrap' }}>
                    {a.status === 'pending'  && <button onClick={() => handleArtisanStatusUpdate(a.id, 'active')}   style={{ background: '#27ae60', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Activate</button>}
                    {a.status === 'active'   && <button onClick={() => handleArtisanStatusUpdate(a.id, 'inactive')} style={{ background: '#e67e22', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Deactivate</button>}
                    {a.status === 'inactive' && <button onClick={() => handleArtisanStatusUpdate(a.id, 'active')}   style={{ background: '#3498db', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Reactivate</button>}
                    <button onClick={() => setView({ type: 'profile-form', data: { ...a, artisan_id: a.id } })}
                      style={{ background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Edit Profile</button>
                  </div>
                </div>
              ))}
              {filteredArtisans.length === 0 && <p style={{ color: '#aaa', textAlign: 'center', padding: 28 }}>No vendors found.</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
