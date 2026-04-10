import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';

const Stars = ({ rating = 4.5, count = 0 }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
      <div style={{ display: 'flex', gap: 1 }}>
        {[1,2,3,4,5].map(i => (
          <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i <= full ? '#a08c5b' : (i === full+1 && half ? 'url(#half)' : '#e0e0e0')} xmlns="http://www.w3.org/2000/svg">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        ))}
      </div>
      {count > 0 && <span style={{ fontSize: 11, color: '#999' }}>({count})</span>}
    </div>
  );
};

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isOutOfStock = !product.stockQuantity || product.stockQuantity === 0;
  const isLowStock = !isOutOfStock && product.stockQuantity <= 3;

  // Mock a "compare at" price (original before discount)
  const originalPrice = product.comparePrice || Math.round(product.price * 1.4);

  const addHandler = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    dispatch(addToCart({ product: product._id, name: product.name, image: product.images[0], price: product.price, quantity: 1 }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <Link to={`/product/${product._id}`}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', transition: 'box-shadow 0.2s', boxShadow: hovered ? '0 4px 20px rgba(0,0,0,0.1)' : 'none' }}
      >
        {/* Image — square aspect ratio */}
        <div style={{ position: 'relative', paddingBottom: '100%', background: '#f7f5f0', overflow: 'hidden' }}>
          <img
            src={product.images[0]}
            alt={product.name}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
          />

          {/* Stock badge */}
          {isLowStock && (
            <span style={{ position: 'absolute', top: 8, left: 8, background: 'var(--color-lowstock)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 7px', borderRadius: 2 }}>
              Only {product.stockQuantity} left
            </span>
          )}
          {isOutOfStock && (
            <span style={{ position: 'absolute', top: 8, left: 8, background: '#555', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 7px', borderRadius: 2 }}>
              SOLD OUT
            </span>
          )}

          {/* Photo credit */}
          <a href="https://unsplash.com" target="_blank" rel="noreferrer"
            onClick={e => e.stopPropagation()}
            style={{ position: 'absolute', bottom: 4, right: 6, fontSize: 9, color: 'rgba(255,255,255,0.75)', textDecoration: 'none', letterSpacing: '0.03em', textShadow: '0 1px 2px rgba(0,0,0,0.6)', pointerEvents: 'auto' }}>
            Photo: Unsplash
          </a>

          {/* Quick add */}
          <button
            onClick={addHandler}
            disabled={isOutOfStock}
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: added ? '#3ed660' : 'var(--color-btn-primary)',
              color: '#fff', border: 'none', padding: '10px', fontSize: 12, fontWeight: 700,
              letterSpacing: '0.06em', cursor: isOutOfStock ? 'not-allowed' : 'pointer',
              opacity: hovered ? 1 : 0, transition: 'opacity 0.2s, background 0.2s',
            }}
          >
            {added ? '✓ ADDED TO CART' : isOutOfStock ? 'OUT OF STOCK' : 'ADD TO CART'}
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: '12px 14px 14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Stars rating={product.rating || 4.5} count={product.numReviews || 0} />

          <p style={{ fontSize: 13, fontWeight: 400, color: '#222', lineHeight: 1.4, marginBottom: 6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.name}
          </p>

          <p style={{ fontSize: 11, color: '#999', marginBottom: 8 }}>
            {product.artisan?.name ?? product.artisan}
            {(product.artisan?.region ?? product.region) && ` · ${product.artisan?.region ?? product.region}`}
          </p>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 'auto' }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a' }}>${product.price}</span>
            <span style={{ fontSize: 12, color: 'var(--color-price-original)', textDecoration: 'line-through' }}>${originalPrice}</span>
            <span style={{ fontSize: 11, color: '#c0392b', fontWeight: 700 }}>
              {Math.round((1 - product.price / originalPrice) * 100)}% off
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
