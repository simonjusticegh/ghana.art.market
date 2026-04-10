import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

const REGIONS = ['Greater Accra','Ashanti','Volta','Eastern','Western','Central','Northern','Upper East','Upper West','Brong-Ahafo','Oti','Bono','Ahafo','Savannah','North East','Western North'];
const CRAFTS  = ['Wood Carvings','Textiles & Kente','Metalwork','Jewelry','Pottery','Basket Weaving','Musical Instruments','Leather Goods','Painting','Beadwork','Other'];
const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
const lbl = { display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' };

export default function VendorProfile() {
  const { userInfo }  = useSelector(s => s.user);
  const artisanId     = userInfo?.artisanId;
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [profile, setProfile]   = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!artisanId) { setLoading(false); return; }
      const { data } = await supabase.from('artisans').select('*').eq('id', artisanId).single();
      setProfile(data || {});
      setLoading(false);
    };
    load();
  }, [artisanId]);

  const set = (k, v) => setProfile(p => ({ ...p, [k]: v }));
  const toggleCraft = c => {
    const current = profile.specialty || [];
    set('specialty', current.includes(c) ? current.filter(x => x !== c) : [...current, c]);
  };

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase.from('artisans').update({
      name:               profile.name,
      phone:              profile.phone || null,
      region:             profile.region,
      bio:                profile.bio,
      specialty:          profile.specialty,
      ig_handle:          profile.ig_handle || null,
      website:            profile.website || null,
      profile_image:      profile.profile_image || null,
      banner_image:       profile.banner_image || null,
      years_experience:   profile.years_experience ? parseInt(profile.years_experience) : null,
    }).eq('id', artisanId);
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success('Profile updated!');
  };

  if (loading) return <p style={{ color: '#aaa', padding: 20 }}>Loading…</p>;
  if (!profile) return <p style={{ color: '#c00', padding: 20 }}>Profile not found.</p>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>My Profile</h2>
          <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>This information appears on your public artisan page.</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          style={{ background: saving ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer' }}>
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>

      {/* Profile preview */}
      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, overflow: 'hidden', marginBottom: 24 }}>
        {profile.banner_image && <img src={profile.banner_image} alt="" style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />}
        <div style={{ padding: '20px 24px', display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: profile.profile_image ? 'transparent' : '#2b4a2b', flexShrink: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, color: '#fff', border: '3px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
            {profile.profile_image ? <img src={profile.profile_image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (profile.name || 'V').charAt(0)}
          </div>
          <div>
            <p style={{ fontSize: 18, fontWeight: 700 }}>{profile.name}</p>
            <p style={{ fontSize: 13, color: '#888' }}>{profile.region} · {(profile.specialty || []).slice(0, 2).join(', ')}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: 24 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Basic Info</p>
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Full Name</label>
              <input style={inp} value={profile.name || ''} onChange={e => set('name', e.target.value)} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Email (read only)</label>
              <input style={{ ...inp, background: '#f5f5f5', color: '#aaa' }} value={profile.email || ''} readOnly />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Phone</label>
              <input style={inp} value={profile.phone || ''} onChange={e => set('phone', e.target.value)} placeholder="+233…" />
            </div>
            <div>
              <label style={lbl}>Region</label>
              <select style={inp} value={profile.region || ''} onChange={e => set('region', e.target.value)}>
                <option value="">Select…</option>
                {REGIONS.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: 24 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Media</p>
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Profile Photo URL</label>
              <input style={inp} value={profile.profile_image || ''} onChange={e => set('profile_image', e.target.value)} placeholder="https://…" />
            </div>
            <div>
              <label style={lbl}>Banner Image URL</label>
              <input style={inp} value={profile.banner_image || ''} onChange={e => set('banner_image', e.target.value)} placeholder="https://…" />
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: 24 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>About & Craft</p>
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Bio</label>
              <textarea style={{ ...inp, resize: 'vertical' }} rows={5} value={profile.bio || ''} onChange={e => set('bio', e.target.value)} placeholder="Tell buyers about yourself and your craft…" />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Years of Experience</label>
              <input style={inp} type="number" min="1" value={profile.years_experience || ''} onChange={e => set('years_experience', e.target.value)} />
            </div>
            <div>
              <label style={lbl}>Craft Specialties</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                {CRAFTS.map(c => (
                  <button type="button" key={c} onClick={() => toggleCraft(c)}
                    style={{ padding: '5px 12px', borderRadius: 20, border: (profile.specialty || []).includes(c) ? '2px solid #2b4a2b' : '1px solid #ddd', background: (profile.specialty || []).includes(c) ? '#2b4a2b' : '#fff', color: (profile.specialty || []).includes(c) ? '#fff' : '#555', fontSize: 12, fontWeight: (profile.specialty || []).includes(c) ? 700 : 400, cursor: 'pointer' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: 24 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Social & Web</p>
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Instagram Handle</label>
              <input style={inp} value={profile.ig_handle || ''} onChange={e => set('ig_handle', e.target.value)} placeholder="@yourhandle" />
            </div>
            <div>
              <label style={lbl}>Website / Portfolio</label>
              <input style={inp} type="url" value={profile.website || ''} onChange={e => set('website', e.target.value)} placeholder="https://…" />
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
        <button onClick={handleSave} disabled={saving}
          style={{ background: saving ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer', letterSpacing: '0.04em' }}>
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
