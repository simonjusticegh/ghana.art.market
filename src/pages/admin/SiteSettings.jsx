import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

const DEFAULT_SETTINGS = {
  hero_title: 'Art That Carries\nA Thousand Years',
  hero_subtitle: "Authentic artifacts sourced directly from master artisans across Ghana's ten regions. Ethically traded, fully authenticated.",
  hero_image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1800&q=90',
  hero_cta_text: 'SHOP THE COLLECTION',
  hero_cta_link: '#collection',
  announcement_text: 'Free shipping on orders over $150 · 80% goes directly to artisans · Certificate of Origin included',
  trust_bar: JSON.stringify([
    { icon: '🏺', title: '200+ Artisans', subtitle: 'Across 10 regions' },
    { icon: '📜', title: 'Certified Authentic', subtitle: 'Certificate of Origin' },
    { icon: '🌍', title: 'Ships Worldwide', subtitle: '40+ countries' },
    { icon: '💰', title: '80% to Artisans', subtitle: 'Fair trade model' },
  ]),
  footer_tagline: 'Connecting the world to the soul of Ghana through authentic handcrafted art.',
  site_name: 'Ghana Art Market',
  banner_left_image:  'https://images.unsplash.com/photo-1589307357824-bf8eea5a0b44?w=900&q=80',
  banner_left_tag:    'The Makers',
  banner_left_title:  'Meet the Artisans Behind Every Piece',
  banner_left_cta:    'LEARN MORE',
  banner_left_link:   '/become-a-member',
  banner_right_image: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=900&q=80',
  banner_right_tag:   'New Arrivals',
  banner_right_title: 'Fresh Kente & Textile Collection',
  banner_right_cta:   'SHOP TEXTILES',
  banner_right_link:  '/?category=textiles',
};

export default function SiteSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('hero');

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from('site_settings').select('*');
      if (data && data.length > 0) {
        const map = {};
        data.forEach(r => { map[r.key] = r.value; });
        setSettings(s => ({ ...s, ...map }));
      }
      setLoading(false);
    };
    load();
  }, []);

  const set = (k, v) => setSettings(s => ({ ...s, [k]: v }));

  const save = async () => {
    setSaving(true);
    const rows = Object.entries(settings).map(([key, value]) => ({ key, value }));
    const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' });
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success('Settings saved! Changes will appear on the site.');
  };

  const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
  const lbl = { display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, letterSpacing: '0.06em', textTransform: 'uppercase' };

  const TABS = [
    { id: 'hero',         label: '🖼️ Hero Banner' },
    { id: 'banner',       label: '🎨 Artwork Panels' },
    { id: 'announcement', label: '📢 Announcement' },
    { id: 'trust',        label: '✅ Trust Bar' },
    { id: 'general',      label: '⚙️ General' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Site Settings</h2>
          <p style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>Changes update the live website immediately after saving.</p>
        </div>
        <button onClick={save} disabled={saving}
          style={{ background: saving ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer' }}>
          {saving ? 'Saving…' : 'Save All Changes'}
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: '#fff', borderRadius: 8, padding: 6, border: '1px solid #eee', width: 'fit-content' }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: '8px 16px', borderRadius: 6, border: 'none', background: tab === t.id ? '#1a1a2e' : 'transparent', color: tab === t.id ? '#fff' : '#555', fontSize: 13, fontWeight: tab === t.id ? 700 : 400, cursor: 'pointer', whiteSpace: 'nowrap' }}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? <p style={{ color: '#aaa' }}>Loading settings…</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Editor */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 28 }}>

            {tab === 'hero' && (
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Hero Banner</h3>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Hero Image URL</label>
                  <input style={inp} value={settings.hero_image} onChange={e => set('hero_image', e.target.value)} placeholder="https://images.unsplash.com/…" />
                  <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>Paste any image URL — Unsplash, your own CDN, etc.</p>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Hero Title</label>
                  <textarea style={{ ...inp, resize: 'vertical' }} rows={3} value={settings.hero_title} onChange={e => set('hero_title', e.target.value)} />
                  <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>Use \n for a line break.</p>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Hero Subtitle</label>
                  <textarea style={{ ...inp, resize: 'vertical' }} rows={3} value={settings.hero_subtitle} onChange={e => set('hero_subtitle', e.target.value)} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={lbl}>CTA Button Text</label>
                    <input style={inp} value={settings.hero_cta_text} onChange={e => set('hero_cta_text', e.target.value)} />
                  </div>
                  <div>
                    <label style={lbl}>CTA Button Link</label>
                    <input style={inp} value={settings.hero_cta_link} onChange={e => set('hero_cta_link', e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {tab === 'banner' && (
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Artwork Panels</h3>
                <p style={{ fontSize: 12, color: '#aaa', marginBottom: 20 }}>The two editorial panels shown below the product grid. Each has its own image, tag, heading, and CTA button.</p>
                {['left', 'right'].map(side => (
                  <div key={side} style={{ background: '#f9f9f9', borderRadius: 8, padding: 18, marginBottom: 16 }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: '#a08c5b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>{side === 'left' ? '⬅ Left Panel' : '➡ Right Panel'}</p>
                    <div style={{ marginBottom: 10 }}>
                      <label style={lbl}>Image URL</label>
                      <input style={inp} value={settings[`banner_${side}_image`] || ''} onChange={e => set(`banner_${side}_image`, e.target.value)} placeholder="https://images.unsplash.com/…" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
                      <div>
                        <label style={lbl}>Tag (small label)</label>
                        <input style={inp} value={settings[`banner_${side}_tag`] || ''} onChange={e => set(`banner_${side}_tag`, e.target.value)} placeholder="e.g. The Makers" />
                      </div>
                      <div>
                        <label style={lbl}>CTA Button Text</label>
                        <input style={inp} value={settings[`banner_${side}_cta`] || ''} onChange={e => set(`banner_${side}_cta`, e.target.value)} placeholder="e.g. LEARN MORE" />
                      </div>
                    </div>
                    <div style={{ marginBottom: 10 }}>
                      <label style={lbl}>Heading</label>
                      <input style={inp} value={settings[`banner_${side}_title`] || ''} onChange={e => set(`banner_${side}_title`, e.target.value)} placeholder="e.g. Meet the Artisans Behind Every Piece" />
                    </div>
                    <div>
                      <label style={lbl}>CTA Link / URL</label>
                      <input style={inp} value={settings[`banner_${side}_link`] || ''} onChange={e => set(`banner_${side}_link`, e.target.value)} placeholder="e.g. /become-a-member" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'announcement' && (
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Announcement Bar</h3>
                <div>
                  <label style={lbl}>Announcement Text</label>
                  <textarea style={{ ...inp, resize: 'vertical' }} rows={3} value={settings.announcement_text} onChange={e => set('announcement_text', e.target.value)} />
                  <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>Use · to separate items (shown scrolling on mobile).</p>
                </div>
              </div>
            )}

            {tab === 'trust' && (
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>Trust Bar Items</h3>
                <p style={{ fontSize: 12, color: '#aaa', marginBottom: 16 }}>Edit the 4 trust indicators shown below the hero.</p>
                {JSON.parse(settings.trust_bar || '[]').map((item, i) => (
                  <div key={i} style={{ background: '#f9f9f9', borderRadius: 8, padding: 14, marginBottom: 12 }}>
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 10, textTransform: 'uppercase' }}>Item {i + 1}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr', gap: 8 }}>
                      <div>
                        <label style={{ ...lbl, fontSize: 10 }}>Icon</label>
                        <input style={{ ...inp, textAlign: 'center' }} value={item.icon} onChange={e => {
                          const arr = JSON.parse(settings.trust_bar);
                          arr[i].icon = e.target.value;
                          set('trust_bar', JSON.stringify(arr));
                        }} />
                      </div>
                      <div>
                        <label style={{ ...lbl, fontSize: 10 }}>Title</label>
                        <input style={inp} value={item.title} onChange={e => {
                          const arr = JSON.parse(settings.trust_bar);
                          arr[i].title = e.target.value;
                          set('trust_bar', JSON.stringify(arr));
                        }} />
                      </div>
                      <div>
                        <label style={{ ...lbl, fontSize: 10 }}>Subtitle</label>
                        <input style={inp} value={item.subtitle} onChange={e => {
                          const arr = JSON.parse(settings.trust_bar);
                          arr[i].subtitle = e.target.value;
                          set('trust_bar', JSON.stringify(arr));
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'general' && (
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>General Settings</h3>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Site Name</label>
                  <input style={inp} value={settings.site_name} onChange={e => set('site_name', e.target.value)} />
                </div>
                <div>
                  <label style={lbl}>Footer Tagline</label>
                  <textarea style={{ ...inp, resize: 'vertical' }} rows={3} value={settings.footer_tagline} onChange={e => set('footer_tagline', e.target.value)} />
                </div>
              </div>
            )}
          </div>

          {/* Live Preview */}
          <div>
            <div style={{ background: '#fff', borderRadius: 10, padding: 20, position: 'sticky', top: 20 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: '#888', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Live Preview</h3>
              {tab === 'hero' && (
                <div style={{ borderRadius: 8, overflow: 'hidden', position: 'relative', aspectRatio: '16/7', background: '#111' }}>
                  <img src={settings.hero_image} alt="hero" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }} onError={e => e.target.style.display='none'} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px 28px' }}>
                    <h2 style={{ color: '#fff', fontSize: 18, fontWeight: 900, lineHeight: 1.3, marginBottom: 8, whiteSpace: 'pre-line' }}>{settings.hero_title}</h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 11, lineHeight: 1.6, marginBottom: 14, maxWidth: 280 }}>{settings.hero_subtitle}</p>
                    <div style={{ background: '#a08c5b', color: '#fff', padding: '7px 16px', borderRadius: 3, fontSize: 11, fontWeight: 700, display: 'inline-block', width: 'fit-content' }}>{settings.hero_cta_text}</div>
                  </div>
                </div>
              )}
              {tab === 'banner' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, borderRadius: 8, overflow: 'hidden' }}>
                  {['left', 'right'].map(side => (
                    <div key={side} style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden', borderRadius: 6 }}>
                      <img src={settings[`banner_${side}_image`]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display='none'} />
                      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 14 }}>
                        <p style={{ color: '#a08c5b', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 5 }}>{settings[`banner_${side}_tag`]}</p>
                        <h4 style={{ color: '#fff', fontSize: 12, fontWeight: 900, lineHeight: 1.3, marginBottom: 8 }}>{settings[`banner_${side}_title`]}</h4>
                        <div style={{ display: 'inline-block', background: side === 'left' ? '#fff' : '#a08c5b', color: side === 'left' ? '#1a1a1a' : '#fff', padding: '4px 10px', fontSize: 9, fontWeight: 700, borderRadius: 2 }}>{settings[`banner_${side}_cta`]}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'announcement' && (
                <div style={{ background: '#1a1a2e', color: '#FFD700', padding: '10px 16px', borderRadius: 4, fontSize: 12, textAlign: 'center' }}>
                  {settings.announcement_text}
                </div>
              )}
              {tab === 'trust' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {JSON.parse(settings.trust_bar || '[]').map((item, i) => (
                    <div key={i} style={{ background: '#f9f7f4', borderRadius: 8, padding: '14px', textAlign: 'center' }}>
                      <div style={{ fontSize: 22, marginBottom: 6 }}>{item.icon}</div>
                      <p style={{ fontSize: 12, fontWeight: 700 }}>{item.title}</p>
                      <p style={{ fontSize: 11, color: '#888' }}>{item.subtitle}</p>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'general' && (
                <div style={{ background: '#1a2e1a', borderRadius: 8, padding: 16 }}>
                  <p style={{ color: '#FFD700', fontWeight: 900, fontSize: 15, marginBottom: 6 }}>{settings.site_name}</p>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, lineHeight: 1.6 }}>{settings.footer_tagline}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
