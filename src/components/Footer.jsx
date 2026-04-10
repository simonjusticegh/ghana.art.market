import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: '#1a2e1a', color: 'rgba(255,255,255,0.7)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px 40px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48 }}>

        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#a08c5b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#fff' }}>GA</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 900, fontSize: 14, lineHeight: 1 }}>GHANA ART MARKET</div>
              <div style={{ color: '#a08c5b', fontSize: 9, letterSpacing: '0.18em', marginTop: 3 }}>EST. 2024</div>
            </div>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.8, maxWidth: 260 }}>
            Ghana's premier marketplace for authentic handcrafted artifacts — connecting master artisans directly with collectors worldwide.
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            {['IG', 'TW', 'FB', 'YT'].map(s => (
              <a key={s} href="#" style={{ width: 32, height: 32, border: '1px solid rgba(255,255,255,0.15)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.6)', transition: 'border-color 0.2s' }}>{s}</a>
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 style={{ color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Shop</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['All Products', '/'], ['Wood Carvings', '/?category=woodcarvings'], ['Textiles & Kente', '/?category=textiles'], ['Jewelry', '/?category=jewelry'], ['Metalwork', '/?category=metalwork'], ['Pottery', '/?category=pottery'], ['Antiques', '/?category=antiques']].map(([l, to]) => (
              <li key={l}><Link to={to} style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >{l}</Link></li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h4 style={{ color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Account</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['Sign In', '/login'], ['Register', '/register'], ['My Orders', '/profile'], ['Shopping Cart', '/cart'], ['Sell on Ghana Art', '/register']].map(([l, to]) => (
              <li key={l}><Link to={to} style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >{l}</Link></li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 style={{ color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Information</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['About Us', 'Artisan Program', 'Authentication', 'Shipping Policy', 'Returns & Refunds', 'Contact Us'].map(l => (
              <li key={l}><a href="#" style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >{l}</a></li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', maxWidth: 1280, margin: '0 auto', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>© {year} Ghana Art Market. All rights reserved.</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginRight: 4 }}>Secure payments</span>
          {['VISA', 'MC', 'AMEX', 'PayPal'].map(c => (
            <span key={c} style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 700, padding: '3px 7px', borderRadius: 2 }}>{c}</span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
