import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export default function ProductsList() {
  const [products, setProducts]   = useState([]);
  const [artisans, setArtisans]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [reassigning, setRA]      = useState(null); // product id being reassigned

  const fetch_ = async () => {
    setLoading(true);
    const [{ data: prods }, { data: arts }] = await Promise.all([
      supabase.from('products').select('*, artisans(id, name), categories(name)').order('created_at', { ascending: false }),
      supabase.from('artisans').select('id, name').eq('status', 'active').order('name'),
    ]);
    setProducts(prods || []);
    setArtisans(arts || []);
    setLoading(false);
  };

  useEffect(() => { fetch_(); }, []);

  const deleteProduct = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) toast.error('Delete failed');
    else { toast.success('Product deleted'); fetch_(); }
  };

  const toggleFeatured = async (id, val) => {
    await supabase.from('products').update({ featured: !val }).eq('id', id);
    setProducts(p => p.map(pr => pr.id === id ? { ...pr, featured: !val } : pr));
  };

  const reassignArtisan = async (productId, artisanId) => {
    const { error } = await supabase.from('products').update({ artisan_id: artisanId || null }).eq('id', productId);
    if (error) { toast.error('Failed to reassign'); return; }
    toast.success('Artisan updated');
    setRA(null);
    fetch_();
  };

  const unassigned = products.filter(p => !p.artisans);
  const filtered   = products.filter(p =>
    !search || (p.name + ' ' + (p.artisans?.name || '')).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Products</h2>
        <Link to="/admin/products/new" style={{ background: '#2b4a2b', color: '#fff', padding: '9px 20px', borderRadius: 4, fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>+ Add Product</Link>
      </div>

      {/* Unattributed warning */}
      {!loading && unassigned.length > 0 && (
        <div style={{ background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 6, padding: '12px 18px', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 20 }}>⚠️</span>
          <span style={{ fontSize: 13, color: '#7d5a00' }}>
            <strong>{unassigned.length} product{unassigned.length > 1 ? 's' : ''}</strong> {unassigned.length > 1 ? 'are' : 'is'} not attributed to a vendor. Use the <strong>Assign</strong> button to link them.
          </span>
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products or artisans…"
          style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '9px 12px', fontSize: 13, boxSizing: 'border-box', outline: 'none' }} />
      </div>

      <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
        {loading ? <p style={{ padding: 32, textAlign: 'center', color: '#aaa' }}>Loading…</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#1a1a2e', color: '#fff' }}>
              <tr>{['Product', 'Category', 'Vendor / Artisan', 'Price', 'Stock', 'Featured', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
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

                  {/* Artisan / Vendor cell */}
                  <td style={{ padding: '12px 14px', minWidth: 180 }}>
                    {reassigning === p.id ? (
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <select defaultValue={p.artisans?.id || ''}
                          onChange={e => reassignArtisan(p.id, e.target.value)}
                          style={{ border: '1px solid #2b4a2b', borderRadius: 4, padding: '5px 8px', fontSize: 12, flex: 1, outline: 'none', background: '#f0f4f0' }}
                          autoFocus>
                          <option value="">— No vendor —</option>
                          {artisans.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                        </select>
                        <button onClick={() => setRA(null)} style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>✕</button>
                      </div>
                    ) : p.artisans ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                          {p.artisans.name.charAt(0)}
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#333' }}>{p.artisans.name}</span>
                        <button onClick={() => setRA(p.id)} title="Reassign vendor" style={{ background: 'none', border: 'none', color: '#bbb', cursor: 'pointer', fontSize: 13, padding: 0, marginLeft: 2 }}>✎</button>
                      </div>
                    ) : (
                      <button onClick={() => setRA(p.id)}
                        style={{ background: '#fff3e0', color: '#e65100', border: '1px solid #ffcc80', padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                        ⚠ Assign Vendor
                      </button>
                    )}
                  </td>

                  <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#2b4a2b' }}>${Number(p.price).toFixed(2)}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, color: p.stock === 0 ? '#c62828' : p.stock < 5 ? '#e65100' : '#333', fontWeight: 700 }}>{p.stock}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <button onClick={() => toggleFeatured(p.id, p.featured)} style={{ background: p.featured ? '#fff8e1' : '#f5f5f5', color: p.featured ? '#f57f17' : '#aaa', border: 'none', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                      {p.featured ? '★ Featured' : '☆ Feature'}
                    </button>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, background: p.status === 'active' ? '#e8f5e9' : '#f5f5f5', color: p.status === 'active' ? '#2e7d32' : '#888', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{p.status}</span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Link to={`/admin/products/edit/${p.id}`} style={{ background: '#FFD700', color: '#1a1a2e', padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700, textDecoration: 'none' }}>Edit</Link>
                      <button onClick={() => deleteProduct(p.id, p.name)} style={{ background: '#fff5f5', color: '#c00', border: '1px solid #fcc', padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && filtered.length === 0 && <p style={{ textAlign: 'center', color: '#aaa', padding: 28 }}>No products found.</p>}
      </div>
    </div>
  );
}
