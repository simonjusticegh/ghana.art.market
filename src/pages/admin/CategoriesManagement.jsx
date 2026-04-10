import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';
import ImageUploader from '../../components/ImageUploader';

const BLANK = { name: '', description: '', image_url: '', slug: '' };

export default function CategoriesManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [editing, setEditing]       = useState(null); // null | 'new' | category object
  const [form, setForm]             = useState(BLANK);
  const [saving, setSaving]         = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('categories').select('*').order('name');
    setCategories(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew  = () => { setForm(BLANK); setEditing('new'); };
  const openEdit = (cat) => { setForm({ ...cat, image_url: cat.image_url || '' }); setEditing(cat); };
  const cancel   = () => { setEditing(null); setForm(BLANK); };

  const set = (k, v) => {
    setForm(f => {
      const next = { ...f, [k]: v };
      if (k === 'name' && (editing === 'new' || !f.slug)) {
        next.slug = v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      }
      return next;
    });
  };

  const save = async () => {
    if (!form.name.trim()) { toast.error('Name is required'); return; }
    setSaving(true);
    const payload = {
      name:        form.name.trim(),
      description: form.description.trim() || null,
      image_url:   form.image_url || null,
      slug:        form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    };
    const { error } = editing === 'new'
      ? await supabase.from('categories').insert([payload])
      : await supabase.from('categories').update(payload).eq('id', editing.id);
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success(editing === 'new' ? 'Category created' : 'Category updated');
    cancel();
    load();
  };

  const remove = async (cat) => {
    if (!window.confirm(`Delete "${cat.name}"? Products in this category will lose their category.`)) return;
    const { error } = await supabase.from('categories').delete().eq('id', cat.id);
    if (error) toast.error('Delete failed');
    else { toast.success('Category deleted'); load(); }
  };

  const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '9px 12px', fontSize: 13, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
  const lbl = { display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, letterSpacing: '0.06em', textTransform: 'uppercase' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Categories</h2>
          <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>Manage product categories visible to vendors and shoppers</p>
        </div>
        {!editing && (
          <button onClick={openNew}
            style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            + Add Category
          </button>
        )}
      </div>

      {/* Form */}
      {editing && (
        <div style={{ background: '#fff', borderRadius: 10, padding: 28, marginBottom: 24, border: '1px solid #eee' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>{editing === 'new' ? 'New Category' : `Edit — ${editing.name}`}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Category Name *</label>
                <input style={inp} value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Wood Carvings" autoFocus />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Slug (URL-safe key)</label>
                <input style={{ ...inp, background: '#f0f0f0', color: '#888' }} value={form.slug} onChange={e => set('slug', e.target.value)} placeholder="auto-generated" />
                <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>Used in URLs and category filters. Auto-generated from name.</p>
              </div>
              <div>
                <label style={lbl}>Description</label>
                <textarea style={{ ...inp, resize: 'vertical' }} rows={3} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Short description shown on category pages…" />
              </div>
            </div>
            <div>
              <label style={lbl}>Category Image</label>
              <ImageUploader
                images={form.image_url ? [form.image_url] : []}
                onChange={urls => set('image_url', urls[0] || '')}
                max={1}
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20, paddingTop: 16, borderTop: '1px solid #f0f0f0' }}>
            <button onClick={cancel} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '10px 22px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
            <button onClick={save} disabled={saving}
              style={{ background: saving ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '10px 28px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer' }}>
              {saving ? 'Saving…' : editing === 'new' ? 'Create Category' : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? <p style={{ padding: 32, textAlign: 'center', color: '#aaa' }}>Loading…</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
          {categories.map(cat => (
            <div key={cat.id} style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: 130, background: '#f5f2ec', position: 'relative', overflow: 'hidden' }}>
                {cat.image_url
                  ? <img src={cat.image_url} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>🏺</div>
                }
              </div>
              <div style={{ padding: '14px 16px', flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a1a' }}>{cat.name}</p>
                {cat.slug && <p style={{ fontSize: 11, color: '#a08c5b', fontFamily: 'monospace', marginTop: 2 }}>/{cat.slug}</p>}
                {cat.description && <p style={{ fontSize: 12, color: '#888', marginTop: 6, lineHeight: 1.5 }}>{cat.description}</p>}
              </div>
              <div style={{ display: 'flex', gap: 8, padding: '0 16px 14px' }}>
                <button onClick={() => openEdit(cat)}
                  style={{ flex: 1, background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '7px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Edit</button>
                <button onClick={() => remove(cat)}
                  style={{ background: '#fff5f5', color: '#c00', border: '1px solid #fcc', padding: '7px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Delete</button>
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: '#aaa' }}>
              <p style={{ fontSize: 32, marginBottom: 10 }}>📂</p>
              <p>No categories yet. Add your first one.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
