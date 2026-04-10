import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

const REGIONS = ['Greater Accra','Ashanti','Volta','Eastern','Western','Central','Northern','Upper East','Upper West','Brong-Ahafo','Oti','Bono','Ahafo','Savannah','North East','Western North'];
const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '10px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
const lbl = { display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' };

function ProductForm({ artisanId, product, categories, onSaved, onCancel }) {
  const isEdit = Boolean(product?.id);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    original_price: product?.original_price || '',
    category_id: product?.category_id || '',
    region: product?.region || '',
    stock: product?.stock ?? 1,
    images: (product?.images || []).join(', '),
    tags: (product?.tags || []).join(', '),
    featured: product?.featured || false,
    certificate_of_origin: product?.certificate_of_origin ?? true,
    status: product?.status || 'active',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.price) { toast.error('Name and price are required'); return; }
    setLoading(true);
    const payload = {
      ...form,
      artisan_id: artisanId,
      price: parseFloat(form.price),
      original_price: form.original_price ? parseFloat(form.original_price) : null,
      stock: parseInt(form.stock),
      images: form.images.split(',').map(s => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map(s => s.trim()).filter(Boolean),
      slug: form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      updated_at: new Date().toISOString(),
    };
    const { error } = isEdit
      ? await supabase.from('products').update(payload).eq('id', product.id)
      : await supabase.from('products').insert([payload]);
    setLoading(false);
    if (error) toast.error(error.message);
    else { toast.success(isEdit ? 'Product updated!' : 'Product listed!'); onSaved(); }
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: 28 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>{isEdit ? 'Edit Product' : 'List a New Product'}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <div>
          <div style={{ marginBottom: 14 }}>
            <label style={lbl}>Product Name *</label>
            <input style={inp} required value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Hand-Woven Kente Cloth" />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={lbl}>Description</label>
            <textarea style={{ ...inp, resize: 'vertical' }} rows={5} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe your product, materials, cultural significance…" />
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={lbl}>Price (USD) *</label>
            <input style={inp} type="number" min="0" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} placeholder="0.00" />
          </div>
          <div>
            <label style={lbl}>Original Price (if on sale)</label>
            <input style={inp} type="number" min="0" step="0.01" value={form.original_price} onChange={e => set('original_price', e.target.value)} placeholder="0.00" />
          </div>
          <div>
            <label style={lbl}>Stock Quantity</label>
            <input style={inp} type="number" min="0" value={form.stock} onChange={e => set('stock', e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Category</label>
            <select style={inp} value={form.category_id} onChange={e => set('category_id', e.target.value)}>
              <option value="">Select…</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>Region</label>
            <select style={inp} value={form.region} onChange={e => set('region', e.target.value)}>
              <option value="">Select…</option>
              {REGIONS.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>Status</label>
            <select style={inp} value={form.status} onChange={e => set('status', e.target.value)}>
              <option value="active">Active (visible)</option>
              <option value="draft">Draft (hidden)</option>
            </select>
          </div>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer', fontSize: 13 }}>
            <input type="checkbox" checked={form.certificate_of_origin} onChange={e => set('certificate_of_origin', e.target.checked)} />
            Certificate of Origin included
          </label>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 20, paddingTop: 16, borderTop: '1px solid #f0f0f0' }}>
        <button onClick={onCancel} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '10px 22px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
        <button onClick={handleSave} disabled={loading}
          style={{ background: loading ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '10px 28px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Saving…' : isEdit ? 'Update Product' : 'List Product'}
        </button>
      </div>
    </div>
  );
}

export default function VendorProducts() {
  const { userInfo }  = useSelector(s => s.user);
  const artisanId     = userInfo?.artisanId;
  const [products, setProducts]   = useState([]);
  const [categories, setCats]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [editing, setEditing]     = useState(null); // null | 'new' | product object
  const [search, setSearch]       = useState('');

  const load = async () => {
    setLoading(true);
    const [{ data: p }, { data: c }] = await Promise.all([
      supabase.from('products').select('*, categories(name)').eq('artisan_id', artisanId).order('created_at', { ascending: false }),
      supabase.from('categories').select('id, name'),
    ]);
    setProducts(p || []);
    setCats(c || []);
    setLoading(false);
  };

  useEffect(() => { if (artisanId) load(); }, [artisanId]);

  const deleteProduct = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('products').delete().eq('id', id).eq('artisan_id', artisanId);
    if (error) toast.error('Delete failed');
    else { toast.success('Product removed'); load(); }
  };

  const filtered = products.filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()));

  if (editing !== null) return (
    <div>
      <ProductForm
        artisanId={artisanId}
        product={editing === 'new' ? null : editing}
        categories={categories}
        onSaved={() => { setEditing(null); load(); }}
        onCancel={() => setEditing(null)}
      />
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>My Products</h2>
          <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{products.length} product{products.length !== 1 ? 's' : ''} listed</p>
        </div>
        <button onClick={() => setEditing('new')}
          style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          + List New Product
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search my products…"
          style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '9px 12px', fontSize: 13, boxSizing: 'border-box', outline: 'none' }} />
      </div>

      {loading ? <p style={{ color: '#aaa', padding: 20 }}>Loading…</p> : filtered.length === 0 ? (
        <div style={{ background: '#fff', border: '2px dashed #ddd', borderRadius: 10, padding: '48px 24px', textAlign: 'center' }}>
          <p style={{ fontSize: 32, marginBottom: 12 }}>🏺</p>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#555', marginBottom: 6 }}>No products listed yet</p>
          <p style={{ fontSize: 13, color: '#888', marginBottom: 20 }}>Start listing your crafts to reach buyers across 40+ countries.</p>
          <button onClick={() => setEditing('new')} style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '11px 28px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>List Your First Product</button>
        </div>
      ) : (
        <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#1a2e1a', color: '#fff' }}>
              <tr>{['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '11px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {p.images?.[0] && <img src={p.images[0]} alt="" style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }} />}
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{p.categories?.name || '—'}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#2b4a2b' }}>${Number(p.price).toFixed(2)}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, color: p.stock === 0 ? '#c62828' : p.stock < 5 ? '#e65100' : '#333', fontWeight: 600 }}>{p.stock}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, background: p.status === 'active' ? '#e8f5e9' : '#f5f5f5', color: p.status === 'active' ? '#2e7d32' : '#888', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{p.status}</span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setEditing(p)} style={{ background: '#a08c5b', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Edit</button>
                      <button onClick={() => deleteProduct(p.id, p.name)} style={{ background: '#fff5f5', color: '#c00', border: '1px solid #fcc', padding: '5px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
