import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { userLogout } from '../store/slices/userSlice';

const TABS = ['Overview', 'My Orders', 'Profile', 'Support'];

const statusColor = { confirmed: '#a08c5b', processing: '#3498db', shipped: '#9b59b6', out_for_delivery: '#e67e22', delivered: '#27ae60', cancelled: '#e74c3c' };

export default function CustomerDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector(s => s.user);
  const { orders } = useSelector(s => s.orders);
  const { cartItems } = useSelector(s => s.cart);
  const [tab, setTab] = useState('Overview');
  const [profile, setProfile] = useState({ name: userInfo?.name || '', email: userInfo?.email || '', phone: '', address: '' });
  const [saved, setSaved] = useState(false);

  if (!userInfo) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <p style={{ fontSize: 18, marginBottom: 16 }}>Please sign in to view your dashboard.</p>
        <Link to="/login?redirect=dashboard" style={{ background: '#2b4a2b', color: '#fff', padding: '12px 28px', borderRadius: 3, fontWeight: 700, fontSize: 13 }}>Sign In</Link>
      </div>
    );
  }

  const totalSpent = orders.reduce((a, o) => a + o.totalPrice, 0);

  const NavTab = ({ t }) => (
    <button onClick={() => setTab(t)}
      style={{ padding: '10px 20px', border: 'none', background: 'none', fontSize: 14, fontWeight: tab === t ? 700 : 400, color: tab === t ? '#2b4a2b' : '#666', borderBottom: tab === t ? '2px solid #2b4a2b' : '2px solid transparent', cursor: 'pointer', letterSpacing: '0.02em' }}>
      {t}
    </button>
  );

  return (
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700 }}>
            {userInfo.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 900 }}>Welcome back, {userInfo.name?.split(' ')[0]}</h1>
            <p style={{ fontSize: 13, color: '#999', marginTop: 2 }}>{userInfo.email}</p>
          </div>
        </div>
        <button onClick={() => { dispatch(userLogout()); navigate('/'); }}
          style={{ background: 'none', border: '1px solid #ddd', padding: '8px 16px', borderRadius: 3, fontSize: 13, color: '#666', cursor: 'pointer' }}>
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(0,0,0,0.08)', marginBottom: 28 }}>
        {TABS.map(t => <NavTab key={t} t={t} />)}
      </div>

      {/* OVERVIEW TAB */}
      {tab === 'Overview' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
            {[
              { label: 'Total Orders', value: orders.length, icon: '📦' },
              { label: 'Total Spent', value: `$${totalSpent.toFixed(2)}`, icon: '💳' },
              { label: 'Cart Items', value: cartItems.length, icon: '🛒' },
              { label: 'Member Since', value: '2024', icon: '🏆' },
            ].map(({ label, value, icon }) => (
              <div key={label} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 20 }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                <p style={{ fontSize: 22, fontWeight: 900, color: '#1a1a1a' }}>{value}</p>
                <p style={{ fontSize: 12, color: '#999', marginTop: 3 }}>{label}</p>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Recent Orders</h2>
          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', background: '#fafafa', borderRadius: 4, border: '1px solid rgba(0,0,0,0.06)' }}>
              <p style={{ fontSize: 14, color: '#999', marginBottom: 16 }}>You haven't placed any orders yet.</p>
              <Link to="/" style={{ background: '#a08c5b', color: '#fff', padding: '10px 22px', borderRadius: 3, fontSize: 13, fontWeight: 700 }}>Start Shopping</Link>
            </div>
          ) : (
            orders.slice(0, 3).map(o => (
              <div key={o._id} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 18, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <img src={o.orderItems[0]?.image} alt="" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 3 }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700 }}>{o._id}</p>
                    <p style={{ fontSize: 11, color: '#999' }}>{new Date(o.createdAt).toLocaleDateString()} · {o.orderItems.length} item(s)</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <span style={{ fontSize: 15, fontWeight: 700 }}>${o.totalPrice}</span>
                  <span style={{ background: statusColor[o.status] + '20', color: statusColor[o.status], fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, textTransform: 'capitalize' }}>{o.status}</span>
                  <Link to={`/track-order/${o._id}`} style={{ fontSize: 12, color: '#a08c5b', fontWeight: 700 }}>Track →</Link>
                </div>
              </div>
            ))
          )}
          {orders.length > 3 && (
            <button onClick={() => setTab('My Orders')} style={{ background: 'none', border: '1px solid #ddd', padding: '10px 20px', borderRadius: 3, fontSize: 13, cursor: 'pointer', marginTop: 8 }}>
              View all orders ({orders.length})
            </button>
          )}
        </div>
      )}

      {/* ORDERS TAB */}
      {tab === 'My Orders' && (
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 900, marginBottom: 20 }}>My Orders</h2>
          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', background: '#fafafa', borderRadius: 4 }}>
              <p style={{ fontSize: 15, color: '#999', marginBottom: 16 }}>No orders yet.</p>
              <Link to="/" style={{ background: '#a08c5b', color: '#fff', padding: '11px 24px', borderRadius: 3, fontSize: 13, fontWeight: 700 }}>Browse Collection</Link>
            </div>
          ) : (
            orders.map(o => (
              <div key={o._id} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 20, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a1a' }}>Order {o._id}</p>
                    <p style={{ fontSize: 11, color: '#999', marginTop: 2 }}>Placed {new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ background: statusColor[o.status] + '20', color: statusColor[o.status], fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20, textTransform: 'capitalize' }}>{o.status.replace('_', ' ')}</span>
                    <span style={{ fontSize: 16, fontWeight: 900 }}>${o.totalPrice}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                  {o.orderItems.map(item => (
                    <div key={item.product} style={{ display: 'flex', gap: 10, alignItems: 'center', background: '#fafafa', padding: '8px 12px', borderRadius: 3, border: '1px solid rgba(0,0,0,0.06)' }}>
                      <img src={item.image} alt={item.name} style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 2 }} />
                      <div>
                        <p style={{ fontSize: 12, fontWeight: 600 }}>{item.name}</p>
                        <p style={{ fontSize: 11, color: '#999' }}>×{item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Link to={`/track-order/${o._id}`} style={{ background: '#2b4a2b', color: '#fff', padding: '8px 18px', borderRadius: 3, fontSize: 12, fontWeight: 700 }}>Track Order</Link>
                  <span style={{ background: '#f9f7f4', padding: '8px 14px', borderRadius: 3, fontSize: 12, color: '#666' }}>Via {o.paymentMethod}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* PROFILE TAB */}
      {tab === 'Profile' && (
        <div style={{ maxWidth: 520 }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, marginBottom: 24 }}>Profile Information</h2>
          <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 28 }}>
            {[['Full Name', 'name', 'text'], ['Email Address', 'email', 'email'], ['Phone Number', 'phone', 'tel'], ['Delivery Address', 'address', 'text']].map(([l, k, t]) => (
              <div key={k} style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#555', marginBottom: 6, textTransform: 'uppercase' }}>{l}</label>
                <input type={t} value={profile[k]} onChange={e => { setProfile({ ...profile, [k]: e.target.value }); setSaved(false); }}
                  style={{ width: '100%', border: '1px solid #ddd', borderRadius: 3, padding: '10px 12px', fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box' }} />
              </div>
            ))}
            {saved && <p style={{ fontSize: 13, color: '#27ae60', marginBottom: 12, fontWeight: 600 }}>✓ Profile saved successfully</p>}
            <button onClick={() => setSaved(true)} style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 3, fontSize: 13, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', width: '100%' }}>
              SAVE CHANGES
            </button>
          </div>
        </div>
      )}

      {/* SUPPORT TAB */}
      {tab === 'Support' && (
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 900, marginBottom: 20 }}>Help & Support</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
            {[
              { icon: '📧', title: 'Email Support', desc: 'support@ghanaartmarket.com', action: 'Send Email' },
              { icon: '💬', title: 'Live Chat', desc: 'Available Mon–Fri, 9am–6pm GMT', action: 'Start Chat' },
              { icon: '📞', title: 'Phone', desc: '+233 (0) 30 000 0000', action: 'Call Us' },
              { icon: '❓', title: 'Help Center', desc: 'Browse our FAQ and guides', action: 'Visit Help Center' },
            ].map(({ icon, title, desc, action }) => (
              <div key={title} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 20, display: 'flex', gap: 14 }}>
                <div style={{ fontSize: 28 }}>{icon}</div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{title}</p>
                  <p style={{ fontSize: 13, color: '#666', marginBottom: 10 }}>{desc}</p>
                  <button style={{ background: 'none', border: '1px solid #ddd', padding: '6px 14px', borderRadius: 3, fontSize: 12, fontWeight: 700, cursor: 'pointer', color: '#333' }}>{action}</button>
                </div>
              </div>
            ))}
          </div>
          <Link to="/contact" style={{ display: 'inline-block', background: '#2b4a2b', color: '#fff', padding: '12px 24px', borderRadius: 3, fontSize: 13, fontWeight: 700 }}>Go to Contact Page</Link>
        </div>
      )}
    </div>
  );
}
