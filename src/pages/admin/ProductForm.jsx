import { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

const REGIONS = ['Greater Accra','Ashanti','Volta','Eastern','Western','Central','Northern','Brong-Ahafo'];

export default function ProductForm() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  // artisan_id may be locked via ?artisan_id=xxx (coming from a vendor profile)
  const lockedArtisanId = searchParams.get('artisan_id');

  const [loading, setLoading] = useState(false);
  const [artisans, setArtisans] = useState([]);
  const [lockedArtisan, setLockedArtisan] = useState(null);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '', description: '', price: '', original_price: '',
    category_id: '', artisan_id: lockedArtisanId || '', region: '',
    stock: 1, featured: false, status: 'active',
    images: '', tags: '', certificate_of_origin: true,
  });

  useEffect(() => {
    const load = async () => {
      const [{ data: art }, { data: cat }] = await Promise.all([
        supabase.from('artisans').select('id,name').eq('status','active'),
        supabase.from('categories').select('id,name'),
      ]);
      setArtisans(art || []);
      setCategories(cat || []);

      // Resolve locked artisan name for display
      if (lockedArtisanId && art) {
        const found = art.find(a => a.id === lockedArtisanId);
        setLockedArtisan(found || null);
      }

      if (isEdit) {
        const { data } = await supabase.from('products').select('*').eq('id', id).single();
        if (data) setForm({ ...data, images: (data.images || []).join(', '), tags: (data.tags || []).join(', ') });
      }
    };
    load();
  }, [id, isEdit, lockedArtisanId]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      price: parseFloat(form.price),
      original_price: form.original_price ? parseFloat(form.original_price) : null,
      stock: parseInt(form.stock),
      images: form.images.split(',').map(s => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map(s => s.trim()).filter(Boolean),
      updated_at: new Date().toISOString(),
      slug: form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
    };
    const { error } = isEdit
      ? await supabase.from('products').update(payload).eq('id', id)
      : await supabase.from('products').insert([payload]);
    setLoading(false);
    if (error) toast.error(error.message);
    else { toast.success(isEdit ? 'Product updated!' : 'Product created!'); navigate('/admin/artisans'); }
  };

  const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
  const lbl = { display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, letterSpacing: '0.06em', textTransform: 'uppercase' };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <Link to="/admin/artisans" style={{ fontSize: 13, color: '#FFD700', textDecoration: 'none', fontWeight: 600 }}>← Back to Artisans</Link>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 6 }}>{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
        {lockedArtisan && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#e8f5e9', border: '1px solid #a5d6a7', borderRadius: 6, padding: '6px 14px', marginTop: 8 }}>
            <span style={{ fontSize: 12, color: '#2e7d32', fontWeight: 600 }}>Vendor:</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#1b5e20' }}>{lockedArtisan.name}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
          {/* Main */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#fff', borderRadius: 10, padding: 24 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Product Details</h3>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Product Name *</label>
                <input style={inp} required value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Hand-Woven Kente Cloth" />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Description</label>
                <textarea style={{ ...inp, resize: 'vertical' }} rows={5} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe the product, its cultural significance, materials used…" />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Image URLs (comma-separated)</label>
                <textarea style={{ ...inp, resize: 'vertical' }} rows={2} value={form.images} onChange={e => set('images', e.target.value)} placeholder="https://..., https://..." />
              </div>
              <div>
                <label style={lbl}>Tags (comma-separated)</label>
                <input style={inp} value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="handmade, kente, ashanti" />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Pricing & Stock</h3>
              <div style={{ marginBottom: 12 }}>
                <label style={lbl}>Price (USD) *</label>
                <input style={inp} type="number" required min="0" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} placeholder="0.00" />
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={lbl}>Original Price (optional)</label>
                <input style={inp} type="number" min="0" step="0.01" value={form.original_price} onChange={e => set('original_price', e.target.value)} placeholder="0.00" />
              </div>
              <div>
                <label style={lbl}>Stock Quantity</label>
                <input style={inp} type="number" min="0" value={form.stock} onChange={e => set('stock', e.target.value)} />
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Organisation</h3>
              <div style={{ marginBottom: 12 }}>
                <label style={lbl}>Category</label>
                <select style={inp} value={form.category_id} onChange={e => set('category_id', e.target.value)}>
                  <option value="">Select category…</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={lbl}>Artisan / Vendor</label>
                {lockedArtisanId ? (
                  <div style={{ border: '1px solid #c8e6c9', borderRadius: 4, padding: '10px 12px', fontSize: 13, background: '#f1f8e9', color: '#2e7d32', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span>🔒</span> {lockedArtisan?.name || 'Loading…'}
                  </div>
                ) : (
                  <select style={inp} value={form.artisan_id} onChange={e => set('artisan_id', e.target.value)}>
                    <option value="">Select artisan…</option>
                    {artisans.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                )}
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={lbl}>Region</label>
                <select style={inp} value={form.region} onChange={e => set('region', e.target.value)}>
                  <option value="">Select region…</option>
                  {REGIONS.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={lbl}>Status</label>
                <select style={inp} value={form.status} onChange={e => set('status', e.target.value)}>
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer', marginBottom: 8 }}>
                <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} />
                <span style={{ fontSize: 13 }}>Featured product</span>
              </label>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.certificate_of_origin} onChange={e => set('certificate_of_origin', e.target.checked)} />
                <span style={{ fontSize: 13 }}>Certificate of Origin included</span>
              </label>
            </div>

            <button type="submit" disabled={loading}
              style={{ background: loading ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '13px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '0.06em' }}>
              {loading ? 'SAVING…' : isEdit ? 'UPDATE PRODUCT' : 'CREATE PRODUCT'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
