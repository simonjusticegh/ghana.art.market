import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const MOCK_PRODUCTS = [
  { _id: '1', name: 'Adinkra Symbol Hand-Carved Panel', artisan: { name: 'Kwame Asante', region: 'Ashanti' }, price: 85, comparePrice: 120, category: 'woodcarvings', stockQuantity: 3, rating: 4.8, numReviews: 34, images: ['https://images.unsplash.com/photo-1601459427108-47e20dd61493?w=800&q=80'] },
  { _id: '2', name: 'Hand-Woven Kente Strip Cloth', artisan: { name: 'Abena Mensah', region: 'Volta' }, price: 220, comparePrice: 320, category: 'textiles', stockQuantity: 5, rating: 4.9, numReviews: 61, images: ['https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=800&q=80'] },
  { _id: '3', name: 'Lost-Wax Brass Figurine', artisan: { name: 'Kofi Boateng', region: 'Ashanti' }, price: 310, comparePrice: 450, category: 'metalwork', stockQuantity: 2, rating: 4.7, numReviews: 19, images: ['https://images.unsplash.com/photo-1573408301185-9519f94815b1?w=800&q=80'] },
  { _id: '4', name: 'Krobo Recycled Glass Bead Necklace', artisan: { name: 'Ama Owusu', region: 'Eastern' }, price: 75, comparePrice: 105, category: 'jewelry', stockQuantity: 8, rating: 4.6, numReviews: 88, images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80'] },
  { _id: '5', name: 'Terracotta Water Vessel', artisan: { name: 'Yaw Darko', region: 'Northern' }, price: 140, comparePrice: 190, category: 'pottery', stockQuantity: 4, rating: 4.5, numReviews: 22, images: ['https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80'] },
  { _id: '6', name: 'Akan Gold-Weight (Abrammuo)', artisan: { name: 'Efua Amponsah', region: 'Ashanti' }, price: 480, comparePrice: 680, category: 'antiques', stockQuantity: 1, rating: 5.0, numReviews: 8, images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80'] },
  { _id: '7', name: 'Bolga Woven Market Basket', artisan: { name: 'Akosua Frempong', region: 'Upper East' }, price: 55, comparePrice: 75, category: 'textiles', stockQuantity: 14, rating: 4.7, numReviews: 103, images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80'] },
  { _id: '8', name: 'Akuaba Fertility Doll', artisan: { name: 'Nana Prempeh', region: 'Ashanti' }, price: 195, comparePrice: 270, category: 'woodcarvings', stockQuantity: 3, rating: 4.8, numReviews: 27, images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80'] },
  { _id: '9', name: 'Ashanti Chief\'s Ceremonial Stool', artisan: { name: 'Kweku Bonsu', region: 'Ashanti' }, price: 560, comparePrice: 780, category: 'woodcarvings', stockQuantity: 1, rating: 4.9, numReviews: 11, images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'] },
  { _id: '10', name: 'Northern Smock (Fugu / Batakari)', artisan: { name: 'Ibrahim Alhassan', region: 'Northern' }, price: 98, comparePrice: 140, category: 'textiles', stockQuantity: 7, rating: 4.6, numReviews: 45, images: ['https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80'] },
  { _id: '11', name: 'Cast Bronze Ceremonial Bell', artisan: { name: 'Kojo Mensah', region: 'Central' }, price: 175, comparePrice: 250, category: 'metalwork', stockQuantity: 5, rating: 4.7, numReviews: 16, images: ['https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=800&q=80'] },
  { _id: '12', name: 'Krobo Powder-Glass Bead Set', artisan: { name: 'Adwoa Sarpong', region: 'Eastern' }, price: 65, comparePrice: 90, category: 'jewelry', stockQuantity: 20, rating: 4.5, numReviews: 72, images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80'] },
];

const CATEGORY_DEFS = [
  { label: 'Wood Carvings',    value: 'woodcarvings', fallback: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400&q=80' },
  { label: 'Textiles & Kente', value: 'textiles',     fallback: 'https://images.unsplash.com/photo-1617195737496-bc30194e3a19?w=400&q=80' },
  { label: 'Jewelry',          value: 'jewelry',      fallback: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80' },
  { label: 'Metalwork',        value: 'metalwork',    fallback: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
  { label: 'Pottery',          value: 'pottery',      fallback: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80' },
  { label: 'Antiques',         value: 'antiques',     fallback: 'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?w=400&q=80' },
];

const REVIEWS = [
  { name: 'Sarah K.', country: 'United States', text: 'Absolutely stunning piece. The craftsmanship is unreal — you can feel the history in every detail. Ships beautifully packaged too.', rating: 5, product: 'Adinkra Panel' },
  { name: 'Marco R.', country: 'Italy', text: 'I ordered the Kente cloth for my studio. It arrived with a certificate of authenticity and a card from the weaver herself. Incredible experience.', rating: 5, product: 'Kente Cloth' },
  { name: 'Priya M.', country: 'United Kingdom', text: 'Third purchase from Ghana Art Market. Always top quality, always authentic. The brass figurine is now the centrepiece of my living room.', rating: 5, product: 'Brass Figurine' },
  { name: 'David O.', country: 'Canada', text: 'The Krobo beads were exactly as described. Vibrant, well-made, and shipped faster than expected. Will definitely be back.', rating: 5, product: 'Krobo Beads' },
];

const W = { maxWidth: 1280, margin: '0 auto', padding: '0 24px' };

const SectionTitle = ({ label, title }) => (
  <div style={{ marginBottom: 28 }}>
    {label && <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 6 }}>{label}</p>}
    <h2 style={{ fontSize: 26, fontWeight: 900, color: '#1a1a1a', lineHeight: 1.2 }}>{title}</h2>
  </div>
);

const HomePage = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const categoryParam = params.get('category') || '';
  const keywordParam = params.get('keyword') || '';

  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [site, setSite] = useState({
    hero_image:    'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1800&q=90',
    hero_title:    'Art That Carries\nA Thousand Years',
    hero_subtitle: "Authentic artifacts sourced directly from master artisans across Ghana's ten regions. Ethically traded, fully authenticated.",
    hero_cta_text: 'SHOP THE COLLECTION',
    hero_cta_link: '#collection',
    banner_left_image:    'https://images.unsplash.com/photo-1589307357824-bf8eea5a0b44?w=900&q=80',
    banner_left_tag:      'The Makers',
    banner_left_title:    'Meet the Artisans Behind Every Piece',
    banner_left_cta:      'LEARN MORE',
    banner_left_link:     '/register',
    banner_right_image:   'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=900&q=80',
    banner_right_tag:     'New Arrivals',
    banner_right_title:   'Fresh Kente & Textile Collection',
    banner_right_cta:     'SHOP TEXTILES',
    banner_right_link:    '/?category=textiles',
  });

  useEffect(() => {
    supabase.from('site_settings').select('key, value').then(({ data }) => {
      if (data && data.length > 0) {
        const map = {};
        data.forEach(r => { map[r.key] = r.value; });
        setSite(s => ({ ...s, ...map }));
      }
    });
  }, []);

  useEffect(() => { setActiveCategory(categoryParam); }, [categoryParam]);

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*, artisans(name, region), categories(name)')
        .eq('status', 'active')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        // Normalise to match the shape the rest of the page expects
        setProducts(data.map(p => ({
          ...p,
          _id: p.id,
          comparePrice: p.original_price,
          stockQuantity: p.stock,
          artisan: p.artisans ? { name: p.artisans.name, region: p.artisans.region } : null,
          // Map category name → slug so homepage filter works
          category: p.categories?.name
            ? p.categories.name.toLowerCase().replace(/[^a-z0-9]+/g, '')
            : p.category,
        })));
      }
      // else: keep MOCK_PRODUCTS so the page is never empty during dev
      setLoading(false);
    };
    fetch_();
  }, []);

  // Build category tiles — pick a random product image per category
  const CATEGORIES = CATEGORY_DEFS.map(cat => {
    const matches = products.filter(p => p.category === cat.value && p.images?.[0]);
    const pick = matches.length > 0 ? matches[Math.floor(Math.random() * matches.length)] : null;
    return { ...cat, img: pick?.images[0] || cat.fallback, vendorName: pick?.artisan?.name || null };
  });

  const filtered = products.filter(p => {
    const cat = activeCategory ? p.category === activeCategory : true;
    const kw = keywordParam ? (p.name + ' ' + (p.artisan?.name ?? '')).toLowerCase().includes(keywordParam.toLowerCase()) : true;
    return cat && kw;
  });

  return (
    <div style={{ background: '#fff' }}>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', height: '80svh', minHeight: 480, overflow: 'hidden' }}>
        <img
          src={site.hero_image}
          alt="Ghanaian artifacts"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
          <div style={{ ...W, width: '100%' }}>
            <div style={{ maxWidth: 520 }}>
              <p style={{ color: '#a08c5b', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>Handcrafted in Ghana</p>
              <h1 style={{ color: '#fff', fontSize: 'clamp(32px, 5vw, 58px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 20, whiteSpace: 'pre-line' }}>
                {site.hero_title}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, lineHeight: 1.7, marginBottom: 32, maxWidth: 400 }}>
                {site.hero_subtitle}
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={site.hero_cta_link || '#collection'} style={{ background: 'var(--color-btn-primary)', color: '#fff', padding: '13px 28px', fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', borderRadius: 3, display: 'inline-block' }}>
                  {site.hero_cta_text}
                </a>
                <Link to="/become-a-member" style={{ background: 'transparent', color: '#fff', padding: '13px 28px', fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', borderRadius: 3, border: '1px solid rgba(255,255,255,0.5)', display: 'inline-block' }}>
                  BECOME A MEMBER
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <div style={{ borderBottom: '1px solid var(--color-border)', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ ...W, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {[
            { icon: '🏺', t: 'Master Artisans', s: 'Verified from all 10 regions' },
            { icon: '📜', t: 'Certificate of Origin', s: 'Authentic documentation included' },
            { icon: '✈️', t: 'Worldwide Shipping', s: 'Secure & fully insured' },
            { icon: '🤝', t: 'Fair Trade', s: 'Artisans earn 80% of sale price' },
          ].map(({ icon, t, s }) => (
            <div key={t} style={{ padding: '18px 16px', display: 'flex', alignItems: 'center', gap: 12, borderRight: '1px solid var(--color-border)' }}>
              <span style={{ fontSize: 22 }}>{icon}</span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a1a' }}>{t}</p>
                <p style={{ fontSize: 11, color: '#999', marginTop: 1 }}>{s}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SHOP BY CATEGORY ── */}
      <section style={{ padding: '60px 0' }}>
        <div style={W}>
          <SectionTitle label="Browse" title="Shop by Category" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
            {CATEGORIES.map(({ label, value, img, vendorName }) => (
              <button key={value} onClick={() => setActiveCategory(activeCategory === value ? '' : value)}
                style={{ border: activeCategory === value ? '2px solid #a08c5b' : '1px solid var(--color-border)', borderRadius: 4, overflow: 'hidden', background: 'none', cursor: 'pointer', textAlign: 'center' }}>
                <div style={{ paddingBottom: '100%', position: 'relative', background: '#f5f2ec' }}>
                  <img src={img} alt={label} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  {vendorName && (
                    <span style={{ position: 'absolute', bottom: 3, right: 5, fontSize: 8, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.02em', textShadow: '0 1px 2px rgba(0,0,0,0.8)', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
                      {vendorName}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', padding: '9px 4px 10px', color: activeCategory === value ? '#a08c5b' : '#333' }}>{label.toUpperCase()}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULAR PICKS ── */}
      <section style={{ padding: '20px 0 60px', borderTop: '1px solid var(--color-border)' }} id="collection">
        <div style={W}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
            <SectionTitle label="Trending" title="Popular Picks" />
            <span style={{ fontSize: 12, color: '#999' }}>{filtered.length} pieces</span>
          </div>

          {loading ? <LoadingSpinner /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {filtered.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── BANNER SPLIT ── */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 400 }}>
        {[
          { side: 'left',  img: site.banner_left_image,  tag: site.banner_left_tag,  title: site.banner_left_title,  cta: site.banner_left_cta,  link: site.banner_left_link },
          { side: 'right', img: site.banner_right_image, tag: site.banner_right_tag, title: site.banner_right_title, cta: site.banner_right_cta, link: site.banner_right_link },
        ].map(({ side, img, tag, title, cta, link }) => (
          <div key={side} style={{ position: 'relative', overflow: 'hidden' }}>
            <img src={img} alt={tag} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 40 }}>
              <p style={{ color: '#a08c5b', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>{tag}</p>
              <h3 style={{ color: '#fff', fontSize: 28, fontWeight: 900, lineHeight: 1.2, marginBottom: 16 }}>{title}</h3>
              <Link to={link || '#'} style={{ display: 'inline-block', background: side === 'left' ? '#fff' : 'var(--color-btn-primary)', color: side === 'left' ? '#1a1a1a' : '#fff', padding: '10px 22px', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', borderRadius: 3, textDecoration: 'none' }}>{cta}</Link>
            </div>
          </div>
        ))}
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '70px 0', borderTop: '1px solid var(--color-border)' }}>
        <div style={W}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <SectionTitle label="Social Proof" title="Happy Customers" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {REVIEWS.map(r => (
              <div key={r.name} style={{ border: '1px solid var(--color-border)', borderRadius: 4, padding: 22 }}>
                <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>
                  {[1,2,3,4,5].map(i => <span key={i} style={{ color: '#a08c5b', fontSize: 14 }}>★</span>)}
                </div>
                <p style={{ fontSize: 13, color: '#333', lineHeight: 1.6, marginBottom: 16 }}>"{r.text}"</p>
                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 12 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: '#1a1a1a' }}>{r.name}</p>
                  <p style={{ fontSize: 11, color: '#999' }}>{r.country} · {r.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={{ padding: '60px 0', background: '#f9f7f4', borderTop: '1px solid var(--color-border)' }}>
        <div style={W}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <SectionTitle label="Our Promise" title="Why Ghana Art Market" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            {[
              { icon: '🔍', title: 'Authenticated & Verified', desc: 'Every artifact is authenticated by our panel of cultural historians and comes with a certificate of origin.' },
              { icon: '✊', title: 'Artisan-First Economy', desc: 'We pay artisans 80% of the sale price — far above industry standard. You buy with a clear conscience.' },
              { icon: '🌱', title: 'Sustainably Sourced', desc: 'Materials are ethically and sustainably harvested. We work only with artisans who follow responsible craft practices.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{ textAlign: 'center', padding: '0 16px' }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 13, color: '#666', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{ padding: '70px 0', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ ...W, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#a08c5b', textTransform: 'uppercase', marginBottom: 10 }}>Stay Inspired</p>
            <h2 style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.2, marginBottom: 14 }}>New Pieces, Every Week</h2>
            <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7 }}>
              Be first to discover new arrivals, limited one-of-a-kind editions, and stories from the artisans behind every piece. No spam — just culture.
            </p>
          </div>
          <div>
            {subscribed ? (
              <div style={{ background: '#f0f9f0', border: '1px solid #3ed660', borderRadius: 4, padding: 24, textAlign: 'center' }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#1a3a1a' }}>You're in! Welcome to the community.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  style={{ flex: 1, border: '1px solid var(--color-border)', padding: '12px 16px', fontSize: 13, borderRadius: 3, outline: 'none', background: '#fafafa' }}
                />
                <button type="submit" style={{ background: 'var(--color-btn-primary)', color: '#fff', border: 'none', padding: '12px 22px', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', borderRadius: 3, whiteSpace: 'nowrap', cursor: 'pointer' }}>
                  SUBSCRIBE
                </button>
              </form>
            )}
            <p style={{ fontSize: 11, color: '#bbb', marginTop: 10 }}>By subscribing you agree to our privacy policy. Unsubscribe any time.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
