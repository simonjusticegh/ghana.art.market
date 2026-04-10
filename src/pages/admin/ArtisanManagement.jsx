import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export default function ArtisanManagement() {
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('artisans').select('*').order('created_at', { ascending: false });
    setArtisans(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    const { error } = await supabase.from('artisans').update({ status }).eq('id', id);
    if (error) toast.error('Update failed');
    else { toast.success('Status updated'); setArtisans(a => a.map(x => x.id === id ? { ...x, status } : x)); }
  };

  const saveEdit = async () => {
    const { error } = await supabase.from('artisans').update({
      name: editing.name, email: editing.email, phone: editing.phone,
      region: editing.region, bio: editing.bio,
    }).eq('id', editing.id);
    if (error) toast.error('Save failed');
    else { toast.success('Artisan updated'); setEditing(null); load(); }
  };

  const filtered = filter === 'all' ? artisans : artisans.filter(a => a.status === filter);
  const statusStyle = { active: { bg: '#e8f5e9', color: '#2e7d32' }, pending: { bg: '#fff3e0', color: '#e65100' }, inactive: { bg: '#f5f5f5', color: '#757575' } };

  if (editing) return (
    <div>
      <button onClick={() => setEditing(null)} style={{ background: 'none', border: 'none', color: '#FFD700', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 20, padding: 0 }}>← Back</button>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Edit Artisan</h2>
      <div style={{ background: '#fff', borderRadius: 10, padding: 28, maxWidth: 560 }}>
        {[['Name', 'name'], ['Email', 'email'], ['Phone', 'phone'], ['Region', 'region']].map(([l, k]) => (
          <div key={k} style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</label>
            <input value={editing[k] || ''} onChange={e => setEditing(x => ({ ...x, [k]: e.target.value }))}
              style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '10px 12px', fontSize: 13, boxSizing: 'border-box' }} />
          </div>
        ))}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Bio</label>
          <textarea value={editing.bio || ''} onChange={e => setEditing(x => ({ ...x, bio: e.target.value }))} rows={4}
            style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '10px 12px', fontSize: 13, resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setEditing(null)} style={{ background: '#fff', border: '1px solid #ddd', color: '#555', padding: '10px 20px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
          <button onClick={saveEdit} style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Save Changes</button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Artisan Management</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Active', value: artisans.filter(a => a.status === 'active').length, color: '#27ae60' },
          { label: 'Pending Review', value: artisans.filter(a => a.status === 'pending').length, color: '#e67e22' },
          { label: 'Inactive', value: artisans.filter(a => a.status === 'inactive').length, color: '#95a5a6' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{loading ? '…' : value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {['all', 'active', 'pending', 'inactive'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '6px 14px', border: filter === f ? '2px solid #1a1a2e' : '1px solid #ddd', borderRadius: 20, background: filter === f ? '#1a1a2e' : '#fff', color: filter === f ? '#fff' : '#555', fontSize: 12, fontWeight: filter === f ? 700 : 400, cursor: 'pointer', textTransform: 'capitalize' }}>
            {f}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {loading ? <p style={{ color: '#aaa', padding: 20 }}>Loading…</p> : filtered.map(a => (
          <div key={a.id} style={{ background: '#fff', borderRadius: 8, padding: 18, border: '1px solid #eee', display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>{a.name?.charAt(0)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 3 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{a.name}</span>
                <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[a.status]?.bg, color: statusStyle[a.status]?.color, padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{a.status}</span>
              </div>
              <p style={{ fontSize: 12, color: '#666' }}>{a.email} · {a.region}</p>
              <p style={{ fontSize: 12, color: '#aaa' }}>{(a.specialty || []).join(', ')}</p>
            </div>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0, flexWrap: 'wrap' }}>
              {a.status === 'pending' && <button onClick={() => updateStatus(a.id, 'active')} style={{ background: '#27ae60', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Approve</button>}
              {a.status === 'active' && <button onClick={() => updateStatus(a.id, 'inactive')} style={{ background: '#e67e22', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Deactivate</button>}
              {a.status === 'inactive' && <button onClick={() => updateStatus(a.id, 'active')} style={{ background: '#3498db', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Reactivate</button>}
              <button onClick={() => setEditing(a)} style={{ background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Edit</button>
            </div>
          </div>
        ))}
        {!loading && filtered.length === 0 && <p style={{ color: '#aaa', textAlign: 'center', padding: 28 }}>No artisans found.</p>}
      </div>
    </div>
  );
}
