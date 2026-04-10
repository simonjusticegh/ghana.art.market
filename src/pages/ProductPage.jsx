import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { supabase } from '../lib/supabase';
import { addToCart } from '../store/slices/cartSlice';
import LoadingSpinner from '../components/LoadingSpinner';

const Stars = ({ rating = 4.5 }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ display: 'flex', gap: 2 }}>
        {[1,2,3,4,5].map(i => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24"
            fill={i <= full ? '#a08c5b' : (i === full+1 && half ? '#a08c5b' : '#e0e0e0')}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        ))}
      </div>
      <span style={{ fontSize: 13, color: '#888' }}>{rating.toFixed(1)}</span>
    </div>
  );
};

export default function ProductPage() {
  const { id }    = useParams();
  const dispatch  = useDispatch();
  const navigate  = useNavigate();

  const [product,  setProduct]  = useState(null);
  const [selected, setSelected] = useState(0);   // selected image index
  const [qty,      setQty]      = useState(1);
  const [added,    setAdded]    = useState(false);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*, artisans(id, name, region, bio, profile_image), categories(name)')
        .eq('id', id)
        .single();
      if (error || !data) { setError('Product not found.'); }
      else { setProduct(data); }
      setLoading(false);
    };
    fetch_();
  }, [id]);

  const addHandler = () => {
    dispatch(addToCart({
      product: product.id,
      name:    product.name,
      image:   product.images?.[0] || '',
      price:   product.price,
      artisan: product.artisans?.name,
      quantity: qty,
    }));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const buyNow = () => {
    addHandler();
    navigate('/cart');
  };

  if (loading) return <LoadingSpinner />;
  if (error)   return (
    <div style={{ textAlign: 'center', padding: 60 }}>
      <p style={{ color: '#c00', marginBottom: 16 }}>{error}</p>
      <Link to="/" style={{ color: '#2b4a2b', fontWeight: 700 }}>← Back to shop</Link>
    </div>
  );

  const images       = product.images || [];
  const outOfStock   = !product.stock || product.stock === 0;
  const lowStock     = !outOfStock && product.stock <= 3;
  const originalPrice = product.original_price || Math.round(product.price * 1.4);
  const discount     = Math.round((1 - product.price / originalPrice) * 100);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28, fontSize: 13, color: '#888' }}>
        <Link to="/" style={{ color: '#a08c5b', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
        <span>/</span>
        {product.categories?.name && <>
          <Link to={`/?category=${product.categories.name.toLowerCase().replace(/[^a-z0-9]+/g,'')}`} style={{ color: '#a08c5b', textDecoration: 'none' }}>{product.categories.name}</Link>
          <span>/</span>
        </>}
        <span style={{ color: '#555' }}>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>

        {/* ── IMAGES ── */}
        <div>
          <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', background: '#f7f5f0', aspectRatio: '1 / 1' }}>
            {images.length > 0
              ? <img src={images[selected]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: 64 }}>🏺</div>
            }
            {lowStock && (
              <span style={{ position: 'absolute', top: 12, left: 12, background: '#e65100', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 3 }}>
                Only {product.stock} left
              </span>
            )}
            {outOfStock && (
              <span style={{ position: 'absolute', top: 12, left: 12, background: '#555', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 3 }}>
                SOLD OUT
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              {images.map((img, i) => (
                <button key={i} onClick={() => setSelected(i)}
                  style={{ width: 70, height: 70, borderRadius: 6, overflow: 'hidden', border: selected === i ? '2px solid #a08c5b' : '2px solid transparent', cursor: 'pointer', padding: 0, background: 'none' }}>
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── DETAILS ── */}
        <div>
          {product.categories?.name && (
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#a08c5b' }}>
              {product.categories.name}
            </span>
          )}

          <h1 style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.2, margin: '10px 0 8px', color: '#1a1a1a' }}>{product.name}</h1>

          {product.artisans && (
            <p style={{ fontSize: 13, color: '#666', marginBottom: 12 }}>
              By <span style={{ fontWeight: 700, color: '#2b4a2b' }}>{product.artisans.name}</span>
              {product.artisans.region && <span> · {product.artisans.region}</span>}
            </p>
          )}

          <Stars rating={product.rating || 4.5} />

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, margin: '18px 0' }}>
            <span style={{ fontSize: 30, fontWeight: 900, color: '#1a1a1a' }}>${Number(product.price).toFixed(2)}</span>
            <span style={{ fontSize: 16, color: '#aaa', textDecoration: 'line-through' }}>${Number(originalPrice).toFixed(2)}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#c0392b', background: '#fdecea', padding: '2px 8px', borderRadius: 3 }}>{discount}% off</span>
          </div>

          {product.description && (
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>About this piece</h3>
              <p style={{ fontSize: 14, color: '#444', lineHeight: 1.8 }}>{product.description}</p>
            </div>
          )}

          {/* Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
            {product.certificate_of_origin && (
              <span style={{ fontSize: 11, background: '#e8f5e9', color: '#2e7d32', padding: '4px 10px', borderRadius: 20, fontWeight: 700 }}>📜 Certificate of Origin</span>
            )}
            {product.featured && (
              <span style={{ fontSize: 11, background: '#fff8e1', color: '#f57f17', padding: '4px 10px', borderRadius: 20, fontWeight: 700 }}>★ Featured</span>
            )}
            {lowStock && (
              <span style={{ fontSize: 11, background: '#fff3e0', color: '#e65100', padding: '4px 10px', borderRadius: 20, fontWeight: 700 }}>🔥 Only {product.stock} left</span>
            )}
          </div>

          {/* Quantity */}
          {!outOfStock && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#555' }}>Quantity</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1px solid #ddd', borderRadius: 4, padding: '4px 8px' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#555', lineHeight: 1, padding: '0 4px' }}>−</button>
                <span style={{ fontSize: 15, fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#555', lineHeight: 1, padding: '0 4px' }}>+</button>
              </div>
              <span style={{ fontSize: 12, color: '#aaa' }}>{product.stock} available</span>
            </div>
          )}

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            <button onClick={addHandler} disabled={outOfStock}
              style={{ flex: 1, background: added ? '#27ae60' : outOfStock ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '14px', borderRadius: 4, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', cursor: outOfStock ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}>
              {outOfStock ? 'OUT OF STOCK' : added ? '✓ ADDED TO CART' : 'ADD TO CART'}
            </button>
            {!outOfStock && (
              <button onClick={buyNow}
                style={{ flex: 1, background: '#a08c5b', color: '#fff', border: 'none', padding: '14px', borderRadius: 4, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', cursor: 'pointer' }}>
                BUY NOW
              </button>
            )}
          </div>

          {/* Trust row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, padding: '16px 0', borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0' }}>
            {[['✈️', 'Free shipping', 'on orders over $150'], ['🔒', 'Secure payment', 'Encrypted checkout'], ['↩️', 'Easy returns', '30-day policy']].map(([icon, t, s]) => (
              <div key={t} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>{icon}</div>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#333' }}>{t}</p>
                <p style={{ fontSize: 10, color: '#aaa' }}>{s}</p>
              </div>
            ))}
          </div>

          {/* Artisan card */}
          {product.artisans && (
            <div style={{ marginTop: 20, background: '#f9f7f4', borderRadius: 8, padding: 16, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>
                {product.artisans.name.charAt(0)}
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>About the artisan</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a1a' }}>{product.artisans.name}</p>
                {product.artisans.region && <p style={{ fontSize: 12, color: '#a08c5b', marginTop: 1 }}>{product.artisans.region}</p>}
                {product.artisans.bio && <p style={{ fontSize: 12, color: '#666', marginTop: 6, lineHeight: 1.6 }}>{product.artisans.bio}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
