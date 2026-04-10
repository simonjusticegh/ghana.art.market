import { useState } from 'react';

const INVENTORY = [
  { id: 'P001', name: 'Hand-Woven Kente Cloth', category: 'Textiles', artisan: 'Ama Boateng', region: 'Volta', stock: 8, threshold: 5, price: 285, status: 'in_stock' },
  { id: 'P002', name: 'Lost-Wax Brass Figurine', category: 'Metalwork', artisan: 'Kofi Mensah', region: 'Greater Accra', stock: 3, threshold: 5, price: 530, status: 'low_stock' },
  { id: 'P003', name: 'Krobo Bead Necklace', category: 'Jewelry', artisan: 'Abena Osei', region: 'Eastern', stock: 14, threshold: 5, price: 87.5, status: 'in_stock' },
  { id: 'P004', name: 'Adinkra Symbol Panel', category: 'Wood Carvings', artisan: 'Yaw Darko', region: 'Brong-Ahafo', stock: 2, threshold: 4, price: 195, status: 'low_stock' },
  { id: 'P005', name: 'Akuaba Fertility Doll', category: 'Wood Carvings', artisan: 'Kwame Asante', region: 'Ashanti', stock: 0, threshold: 3, price: 310, status: 'out_of_stock' },
  { id: 'P006', name: 'Wax Print Fabric Roll', category: 'Textiles', artisan: 'Ama Boateng', region: 'Volta', stock: 22, threshold: 10, price: 45, status: 'in_stock' },
  { id: 'P007', name: 'Ceremonial Stool', category: 'Wood Carvings', artisan: 'Yaw Darko', region: 'Brong-Ahafo', stock: 4, threshold: 3, price: 420, status: 'in_stock' },
  { id: 'P008', name: 'Talking Drum', category: 'Others', artisan: 'Kofi Mensah', region: 'Greater Accra', stock: 1, threshold: 3, price: 280, status: 'low_stock' },
  { id: 'P009', name: 'Baule Mask', category: 'Wood Carvings', artisan: 'Kwame Asante', region: 'Ashanti', stock: 6, threshold: 4, price: 195, status: 'in_stock' },
  { id: 'P010', name: 'Gold Kente Scarf', category: 'Textiles', artisan: 'Ama Boateng', region: 'Volta', stock: 0, threshold: 5, price: 95, status: 'out_of_stock' },
];

const statusStyle = {
  in_stock: { bg: '#e8f5e9', color: '#2e7d32', label: 'In Stock' },
  low_stock: { bg: '#fff3e0', color: '#e65100', label: 'Low Stock' },
  out_of_stock: { bg: '#fdecea', color: '#c62828', label: 'Out of Stock' },
};

export default function InventoryManagement() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = INVENTORY.filter(p => {
    const s = filter === 'all' || p.status === filter;
    const q = !search || (p.name + p.artisan + p.category).toLowerCase().includes(search.toLowerCase());
    return s && q;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Inventory Management</h2>
        <button style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Add Product</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Products', value: INVENTORY.length, color: '#3498db' },
          { label: 'In Stock', value: INVENTORY.filter(p => p.status === 'in_stock').length, color: '#27ae60' },
          { label: 'Low Stock Alert', value: INVENTORY.filter(p => p.status === 'low_stock').length, color: '#e67e22' },
          { label: 'Out of Stock', value: INVENTORY.filter(p => p.status === 'out_of_stock').length, color: '#e74c3c' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {INVENTORY.filter(p => p.status !== 'in_stock').length > 0 && (
        <div style={{ background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 8, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 18 }}>⚠️</span>
          <p style={{ fontSize: 13, color: '#5d4037' }}>
            <strong>{INVENTORY.filter(p => p.status !== 'in_stock').length} products</strong> need attention —{' '}
            {INVENTORY.filter(p => p.status === 'low_stock').length} low stock,{' '}
            {INVENTORY.filter(p => p.status === 'out_of_stock').length} out of stock.
          </p>
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
          style={{ flex: 1, border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          {['all', 'in_stock', 'low_stock', 'out_of_stock'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '6px 12px', border: filter === f ? '2px solid #1a1a2e' : '1px solid #ddd', borderRadius: 20, background: filter === f ? '#1a1a2e' : '#fff', color: filter === f ? '#fff' : '#555', fontSize: 11, fontWeight: filter === f ? 700 : 400, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              {f.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#1a1a2e', color: '#fff' }}>
            <tr>
              {['Product', 'Category', 'Artisan', 'Region', 'Stock', 'Threshold', 'Price', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} style={{ borderBottom: '1px solid #f0f0f0', background: p.status === 'out_of_stock' ? '#fff8f8' : i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '12px 14px' }}>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</p>
                  <p style={{ fontSize: 11, color: '#999' }}>{p.id}</p>
                </td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{p.category}</td>
                <td style={{ padding: '12px 14px', fontSize: 12 }}>{p.artisan}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{p.region}</td>
                <td style={{ padding: '12px 14px', fontSize: 14, fontWeight: 700, color: p.stock === 0 ? '#c62828' : p.stock <= p.threshold ? '#e65100' : '#2e7d32' }}>{p.stock}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: '#999' }}>{p.threshold}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#555' }}>${p.price}</td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[p.status].bg, color: statusStyle[p.status].color, padding: '3px 8px', borderRadius: 20 }}>{statusStyle[p.status].label}</span>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={{ background: '#FFD700', color: '#1a1a2e', border: 'none', padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Edit</button>
                    {p.status !== 'in_stock' && <button style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Restock</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
