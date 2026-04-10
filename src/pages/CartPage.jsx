import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice';

const CartPage = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { cartItems } = useSelector(s => s.cart);

  const subtotal  = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const shipping  = subtotal >= 150 ? 0 : 28;
  const total     = subtotal + shipping;
  const itemCount = cartItems.reduce((t, i) => t + i.quantity, 0);

  if (cartItems.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>🛒</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>Your cart is empty</h2>
      <p style={{ color: '#888', fontSize: 14, marginBottom: 28 }}>Discover handcrafted pieces from master artisans across Ghana.</p>
      <Link to="/" style={{ background: '#2b4a2b', color: '#fff', padding: '13px 30px', borderRadius: 4, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', textDecoration: 'none' }}>
        BROWSE COLLECTION
      </Link>
    </div>
  );

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 6 }}>Shopping Cart</h1>
      <p style={{ fontSize: 13, color: '#888', marginBottom: 28 }}>{itemCount} item{itemCount !== 1 ? 's' : ''}</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28, alignItems: 'start' }}>

        {/* Items */}
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #eee', overflow: 'hidden' }}>
          {cartItems.map((item, i) => (
            <div key={item.product} style={{ display: 'flex', gap: 16, padding: '20px 24px', borderBottom: i < cartItems.length - 1 ? '1px solid #f0f0f0' : 'none', alignItems: 'flex-start' }}>
              {/* Image */}
              <Link to={`/product/${item.product}`} style={{ flexShrink: 0 }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 6, border: '1px solid #eee' }}
                />
              </Link>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <Link to={`/product/${item.product}`} style={{ fontSize: 14, fontWeight: 700, color: '#1a1a1a', textDecoration: 'none', display: 'block', marginBottom: 4 }}>
                  {item.name}
                </Link>
                {item.artisan && (
                  <p style={{ fontSize: 12, color: '#a08c5b', marginBottom: 8 }}>{item.artisan}</p>
                )}
                <p style={{ fontSize: 11, color: '#bbb', marginBottom: 12 }}>Certificate of authenticity included</p>

                {/* Qty controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    onClick={() => item.quantity > 1
                      ? dispatch(updateQuantity({ product: item.product, quantity: item.quantity - 1 }))
                      : dispatch(removeFromCart(item.product))
                    }
                    style={{ width: 28, height: 28, borderRadius: 4, border: '1px solid #ddd', background: '#fafafa', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}>
                    −
                  </button>
                  <span style={{ fontSize: 14, fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                  <button
                    onClick={() => dispatch(updateQuantity({ product: item.product, quantity: item.quantity + 1 }))}
                    style={{ width: 28, height: 28, borderRadius: 4, border: '1px solid #ddd', background: '#fafafa', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}>
                    +
                  </button>
                  <button
                    onClick={() => dispatch(removeFromCart(item.product))}
                    style={{ marginLeft: 8, background: 'none', border: 'none', color: '#bbb', fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}>
                    Remove
                  </button>
                </div>
              </div>

              {/* Price */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#1a1a1a' }}>${(item.price * item.quantity).toFixed(2)}</p>
                {item.quantity > 1 && (
                  <p style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>${item.price} each</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #eee', padding: 24, position: 'sticky', top: 80 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Order Summary</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#555' }}>
              <span>Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
              <span style={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#555' }}>
              <span>Shipping</span>
              <span style={{ fontWeight: 600, color: shipping === 0 ? '#2e7d32' : '#333' }}>
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            {shipping > 0 && (
              <p style={{ fontSize: 11, color: '#a08c5b', background: '#fffbf0', border: '1px solid #ffe082', borderRadius: 4, padding: '6px 10px' }}>
                Add ${(150 - subtotal).toFixed(2)} more for free worldwide shipping
              </p>
            )}
          </div>

          <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 14, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700 }}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>Taxes calculated at checkout</p>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            style={{ width: '100%', background: '#2b4a2b', color: '#fff', border: 'none', padding: '14px', borderRadius: 4, fontSize: 14, fontWeight: 700, letterSpacing: '0.06em', cursor: 'pointer', marginBottom: 12 }}>
            PROCEED TO CHECKOUT
          </button>

          <Link to="/" style={{ display: 'block', textAlign: 'center', fontSize: 13, color: '#888', textDecoration: 'none' }}>
            ← Continue Shopping
          </Link>

          {/* Trust badges */}
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #f5f5f5', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              ['🔒', 'Secure checkout'],
              ['📜', 'Certificate of authenticity'],
              ['✈️', 'Insured worldwide shipping'],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#888' }}>
                <span>{icon}</span><span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
