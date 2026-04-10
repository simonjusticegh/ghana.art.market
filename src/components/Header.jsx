import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { userLogout } from '../store/slices/userSlice';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const { cartItems } = useSelector((s) => s.cart);
  const { userInfo } = useSelector((s) => s.user);
  const cartCount = cartItems.reduce((a, i) => a + i.quantity, 0);

  const searchHandler = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/?keyword=${search.trim()}`); setSearchOpen(false); }
  };

  const NAV = [
    ['Wood Carvings', '/?category=woodcarvings'],
    ['Textiles & Kente', '/?category=textiles'],
    ['Jewelry', '/?category=jewelry'],
    ['Metalwork', '/?category=metalwork'],
    ['Pottery', '/?category=pottery'],
    ['Antiques', '/?category=antiques'],
  ];

  return (
    <>
      {/* Announcement */}
      <div style={{ background: '#1a2e1a', color: '#d4c9a8', fontSize: 12, textAlign: 'center', padding: '7px 16px', letterSpacing: '0.04em' }}>
        Free worldwide shipping on orders over $150 &nbsp;·&nbsp; Certificates of authenticity included
      </div>

      <header style={{ background: 'var(--color-header-bg)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>

          {/* Logo */}
          <Link to="/" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#a08c5b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 16, color: '#fff', letterSpacing: '-1px' }}>GA</div>
            <div>
              <div style={{ color: '#ffffff', fontWeight: 900, fontSize: 15, lineHeight: 1, letterSpacing: '0.02em' }}>GHANA ART</div>
              <div style={{ color: '#a08c5b', fontSize: 9, fontWeight: 700, letterSpacing: '0.18em', lineHeight: 1, marginTop: 2 }}>MARKET</div>
            </div>
          </Link>

          {/* Nav */}
          <nav style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 4 }}>
            {NAV.map(([label, to]) => (
              <Link key={label} to={to} style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 400, padding: '4px 10px', borderRadius: 3, whiteSpace: 'nowrap', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
              >{label}</Link>
            ))}
          </nav>

          {/* Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {/* Search */}
            <button onClick={() => setSearchOpen(!searchOpen)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.8)', padding: 8, display: 'flex', alignItems: 'center' }} aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>

            {/* Account */}
            {userInfo ? (
              <Link to={userInfo.isAdmin ? '/admin/dashboard' : userInfo.isVendor ? '/vendor/dashboard' : '/dashboard'}
                style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', padding: '4px 8px', borderRadius: 20, background: userInfo.isAdmin ? 'rgba(255,215,0,0.15)' : userInfo.isVendor ? 'rgba(160,140,91,0.2)' : 'rgba(255,255,255,0.1)' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: userInfo.isAdmin ? '#FFD700' : '#a08c5b', color: userInfo.isAdmin ? '#1a1a2e' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                  {(userInfo.name || userInfo.email || 'U').charAt(0).toUpperCase()}
                </div>
                <div>
                  <span style={{ color: '#fff', fontSize: 13, fontWeight: 600, maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                    {userInfo.name || userInfo.email?.split('@')[0]}
                  </span>
                  {userInfo.isAdmin  && <span style={{ fontSize: 10, color: '#FFD700', fontWeight: 700, letterSpacing: '0.06em' }}>ADMIN</span>}
                  {userInfo.isVendor && <span style={{ fontSize: 10, color: '#a08c5b', fontWeight: 700, letterSpacing: '0.06em' }}>VENDOR</span>}
                </div>
              </Link>
            ) : (
              <Link to="/login" style={{ color: 'rgba(255,255,255,0.8)', padding: 8, display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>Sign In</span>
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" style={{ position: 'relative', color: 'rgba(255,255,255,0.8)', padding: 8, display: 'flex', alignItems: 'center' }} aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {cartCount > 0 && (
                <span style={{ position: 'absolute', top: 2, right: 2, background: '#a08c5b', color: '#fff', fontSize: 9, fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {!userInfo && (
              <Link to="/register" style={{ background: 'var(--color-btn-primary)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '8px 16px', borderRadius: 3, letterSpacing: '0.04em', marginLeft: 4, whiteSpace: 'nowrap' }}>
                REGISTER
              </Link>
            )}
          </div>
        </div>

        {/* Search bar dropdown */}
        {searchOpen && (
          <div style={{ background: '#1e361e', borderTop: '1px solid rgba(255,255,255,0.1)', padding: '12px 24px' }}>
            <form onSubmit={searchHandler} style={{ maxWidth: 560, margin: '0 auto', display: 'flex', gap: 8 }}>
              <input
                autoFocus
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search artifacts, artisans, regions…"
                style={{ flex: 1, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', color: '#fff', padding: '9px 14px', borderRadius: 3, fontSize: 13, outline: 'none' }}
              />
              <button type="submit" style={{ background: 'var(--color-btn-primary)', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 3, fontSize: 12, fontWeight: 700, letterSpacing: '0.04em' }}>
                SEARCH
              </button>
            </form>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
