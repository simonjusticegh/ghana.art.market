import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { placeOrder } from '../store/slices/orderSlice';
import { clearCart } from '../store/slices/cartSlice';

const STEPS = ['Shipping', 'Payment', 'Review', 'Confirmation'];

const S = {
  wrap: { maxWidth: 860, margin: '0 auto' },
  card: { background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 28, marginBottom: 20 },
  label: { display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#555', marginBottom: 6, textTransform: 'uppercase' },
  input: { width: '100%', border: '1px solid #ddd', borderRadius: 3, padding: '10px 12px', fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box' },
  btn: { background: '#a08c5b', color: '#fff', border: 'none', padding: '13px 32px', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', borderRadius: 3, cursor: 'pointer', width: '100%' },
  btnGhost: { background: '#fff', color: '#333', border: '1px solid #ddd', padding: '13px 32px', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', borderRadius: 3, cursor: 'pointer' },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
};

const PAYMENT_METHODS = ['Credit Card', 'Debit Card', 'Mobile Money', 'PayPal', 'Bank Transfer'];

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector(s => s.cart);
  const { userInfo } = useSelector(s => s.user);
  const { currentOrder } = useSelector(s => s.orders);

  const [step, setStep] = useState(0);
  const [processing, setProcessing] = useState(false);

  const [shipping, setShipping] = useState({ fullName: userInfo?.name || '', email: userInfo?.email || '', phone: '', address: '', city: '', country: 'Ghana', postalCode: '' });
  const [payment, setPayment] = useState({ method: 'Credit Card', cardNumber: '', cardName: '', expiry: '', cvv: '', mobileNumber: '' });

  const subtotal = cartItems.reduce((a, i) => a + i.price * i.quantity, 0);
  const shippingFee = subtotal >= 150 ? 0 : 15;
  const tax = +(subtotal * 0.05).toFixed(2);
  const total = +(subtotal + shippingFee + tax).toFixed(2);

  if (!cartItems.length && step < 3) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <p style={{ fontSize: 18, marginBottom: 16 }}>Your cart is empty.</p>
        <Link to="/" style={{ background: '#a08c5b', color: '#fff', padding: '12px 28px', borderRadius: 3, fontWeight: 700, fontSize: 13 }}>Continue Shopping</Link>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 1800)); // simulate payment
    dispatch(placeOrder({
      orderItems: cartItems,
      shippingAddress: shipping,
      paymentMethod: payment.method,
      subtotal,
      shippingPrice: shippingFee,
      tax,
      totalPrice: total,
      user: { name: userInfo?.name || shipping.fullName, email: userInfo?.email || shipping.email },
    }));
    dispatch(clearCart());
    setProcessing(false);
    setStep(3);
  };

  // ── STEP BAR ──
  const StepBar = () => (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 36 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: i <= step ? '#2b4a2b' : '#e5e5e5', color: i <= step ? '#fff' : '#999', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
              {i < step ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: 11, marginTop: 5, color: i === step ? '#2b4a2b' : '#999', fontWeight: i === step ? 700 : 400 }}>{s}</span>
          </div>
          {i < STEPS.length - 1 && <div style={{ flex: 1, height: 2, background: i < step ? '#2b4a2b' : '#e5e5e5', margin: '0 8px', marginBottom: 18 }} />}
        </div>
      ))}
    </div>
  );

  // ── ORDER SUMMARY SIDEBAR ──
  const Summary = () => (
    <div style={{ background: '#f9f7f4', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 4, padding: 24 }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Order Summary</h3>
      <div style={{ marginBottom: 16 }}>
        {cartItems.map(item => (
          <div key={item.product} style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <img src={item.image} alt={item.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 3 }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{item.name}</p>
              <p style={{ fontSize: 11, color: '#999', marginTop: 2 }}>Qty: {item.quantity}</p>
            </div>
            <p style={{ fontSize: 13, fontWeight: 700 }}>${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: 14 }}>
        {[['Subtotal', `$${subtotal.toFixed(2)}`], ['Shipping', shippingFee === 0 ? 'FREE' : `$${shippingFee}`], ['Tax (5%)', `$${tax}`]].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
            <span style={{ color: '#666' }}>{l}</span><span>{v}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 900, marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(0,0,0,0.08)' }}>
          <span>Total</span><span>${total}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div style={S.wrap}>
      <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 28 }}>Checkout</h1>
      <StepBar />

      <div style={{ display: 'grid', gridTemplateColumns: step === 3 ? '1fr' : '1fr 340px', gap: 24 }}>
        <div>

          {/* ── STEP 0: SHIPPING ── */}
          {step === 0 && (
            <div style={S.card}>
              <h2 style={{ fontSize: 16, fontWeight: 900, marginBottom: 20 }}>Shipping Information</h2>
              <div style={S.row2}>
                {[['Full Name', 'fullName', 'text'], ['Email Address', 'email', 'email']].map(([l, k, t]) => (
                  <div key={k}><label style={S.label}>{l}</label>
                    <input style={S.input} type={t} value={shipping[k]} onChange={e => setShipping({ ...shipping, [k]: e.target.value })} /></div>
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <label style={S.label}>Phone Number</label>
                <input style={S.input} type="tel" value={shipping.phone} onChange={e => setShipping({ ...shipping, phone: e.target.value })} placeholder="+233 XX XXX XXXX" />
              </div>
              <div style={{ marginTop: 16 }}>
                <label style={S.label}>Street Address</label>
                <input style={S.input} type="text" value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} placeholder="House number, street name" />
              </div>
              <div style={{ ...S.row2, marginTop: 16 }}>
                {[['City', 'city'], ['Postal Code', 'postalCode']].map(([l, k]) => (
                  <div key={k}><label style={S.label}>{l}</label>
                    <input style={S.input} type="text" value={shipping[k]} onChange={e => setShipping({ ...shipping, [k]: e.target.value })} /></div>
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <label style={S.label}>Country</label>
                <select style={S.input} value={shipping.country} onChange={e => setShipping({ ...shipping, country: e.target.value })}>
                  {['Ghana', 'Nigeria', 'United States', 'United Kingdom', 'Canada', 'Germany', 'France', 'Australia', 'Other'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ marginTop: 24 }}>
                <button style={S.btn} onClick={() => { if (shipping.fullName && shipping.address && shipping.city) setStep(1); }}>Continue to Payment</button>
              </div>
            </div>
          )}

          {/* ── STEP 1: PAYMENT ── */}
          {step === 1 && (
            <div style={S.card}>
              <h2 style={{ fontSize: 16, fontWeight: 900, marginBottom: 20 }}>Payment Method</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
                {PAYMENT_METHODS.map(m => (
                  <button key={m} onClick={() => setPayment({ ...payment, method: m })}
                    style={{ padding: '10px 18px', border: payment.method === m ? '2px solid #2b4a2b' : '1px solid #ddd', borderRadius: 3, background: payment.method === m ? '#f0f5f0' : '#fff', fontWeight: payment.method === m ? 700 : 400, fontSize: 13, cursor: 'pointer', color: payment.method === m ? '#2b4a2b' : '#333' }}>
                    {m}
                  </button>
                ))}
              </div>

              {['Credit Card', 'Debit Card'].includes(payment.method) && (
                <>
                  <div style={{ marginBottom: 16 }}><label style={S.label}>Card Number</label>
                    <input style={S.input} placeholder="1234 5678 9012 3456" value={payment.cardNumber} onChange={e => setPayment({ ...payment, cardNumber: e.target.value })} /></div>
                  <div style={{ marginBottom: 16 }}><label style={S.label}>Name on Card</label>
                    <input style={S.input} value={payment.cardName} onChange={e => setPayment({ ...payment, cardName: e.target.value })} /></div>
                  <div style={S.row2}>
                    <div><label style={S.label}>Expiry Date</label><input style={S.input} placeholder="MM/YY" value={payment.expiry} onChange={e => setPayment({ ...payment, expiry: e.target.value })} /></div>
                    <div><label style={S.label}>CVV</label><input style={S.input} placeholder="123" type="password" maxLength={4} value={payment.cvv} onChange={e => setPayment({ ...payment, cvv: e.target.value })} /></div>
                  </div>
                </>
              )}
              {payment.method === 'Mobile Money' && (
                <div><label style={S.label}>Mobile Money Number</label>
                  <input style={S.input} placeholder="+233 XX XXX XXXX" value={payment.mobileNumber} onChange={e => setPayment({ ...payment, mobileNumber: e.target.value })} /></div>
              )}
              {['PayPal', 'Bank Transfer'].includes(payment.method) && (
                <div style={{ background: '#f9f7f4', padding: 16, borderRadius: 3, fontSize: 13, color: '#666' }}>
                  {payment.method === 'PayPal' ? 'You will be redirected to PayPal to complete your payment after reviewing your order.' : 'Bank transfer details will be sent to your email after placing the order.'}
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <button style={S.btnGhost} onClick={() => setStep(0)}>← Back</button>
                <button style={{ ...S.btn, flex: 1 }} onClick={() => setStep(2)}>Review Order</button>
              </div>
            </div>
          )}

          {/* ── STEP 2: REVIEW ── */}
          {step === 2 && (
            <div>
              <div style={S.card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 900 }}>Shipping Address</h2>
                  <button onClick={() => setStep(0)} style={{ fontSize: 12, color: '#a08c5b', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}>Edit</button>
                </div>
                <p style={{ fontSize: 14 }}>{shipping.fullName}</p>
                <p style={{ fontSize: 13, color: '#666', marginTop: 4 }}>{shipping.address}, {shipping.city}, {shipping.country} {shipping.postalCode}</p>
                <p style={{ fontSize: 13, color: '#666' }}>{shipping.email} · {shipping.phone}</p>
              </div>

              <div style={S.card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 900 }}>Payment</h2>
                  <button onClick={() => setStep(1)} style={{ fontSize: 12, color: '#a08c5b', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}>Edit</button>
                </div>
                <p style={{ fontSize: 14 }}>{payment.method}</p>
                {payment.cardNumber && <p style={{ fontSize: 13, color: '#666', marginTop: 4 }}>•••• •••• •••• {payment.cardNumber.slice(-4)}</p>}
              </div>

              <div style={S.card}>
                <h2 style={{ fontSize: 16, fontWeight: 900, marginBottom: 16 }}>Order Items ({cartItems.length})</h2>
                {cartItems.map(item => (
                  <div key={item.product} style={{ display: 'flex', gap: 14, borderBottom: '1px solid rgba(0,0,0,0.06)', paddingBottom: 12, marginBottom: 12 }}>
                    <img src={item.image} alt={item.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 3 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</p>
                      <p style={{ fontSize: 12, color: '#999', marginTop: 3 }}>Qty: {item.quantity} × ${item.price}</p>
                    </div>
                    <p style={{ fontWeight: 700 }}>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button style={S.btnGhost} onClick={() => setStep(1)}>← Back</button>
                <button style={{ ...S.btn, flex: 1, opacity: processing ? 0.7 : 1 }} onClick={handlePlaceOrder} disabled={processing}>
                  {processing ? 'Processing Payment…' : `Place Order · $${total}`}
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: CONFIRMATION ── */}
          {step === 3 && currentOrder && (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#f0f9f0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 32 }}>✓</div>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: '#1a1a1a', marginBottom: 8 }}>Order Confirmed!</h2>
              <p style={{ fontSize: 15, color: '#666', marginBottom: 24 }}>Thank you for your purchase. Your order has been received and is being processed.</p>

              <div style={{ background: '#f9f7f4', borderRadius: 4, padding: 24, maxWidth: 400, margin: '0 auto 28px', textAlign: 'left' }}>
                {[['Order ID', currentOrder._id], ['Tracking Number', currentOrder.trackingNumber], ['Payment', currentOrder.paymentMethod], ['Total', `$${currentOrder.totalPrice}`], ['Estimated Delivery', '7–14 business days']].map(([l, v]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                    <span style={{ color: '#888' }}>{l}</span>
                    <span style={{ fontWeight: 700 }}>{v}</span>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: 13, color: '#999', marginBottom: 24 }}>A confirmation email has been sent to <strong>{currentOrder.shippingAddress.email}</strong></p>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to={`/track-order/${currentOrder._id}`} style={{ background: '#2b4a2b', color: '#fff', padding: '12px 24px', borderRadius: 3, fontSize: 13, fontWeight: 700 }}>Track My Order</Link>
                <Link to="/dashboard" style={{ background: '#fff', color: '#333', padding: '12px 24px', borderRadius: 3, fontSize: 13, fontWeight: 700, border: '1px solid #ddd' }}>My Dashboard</Link>
                <Link to="/" style={{ background: '#fff', color: '#333', padding: '12px 24px', borderRadius: 3, fontSize: 13, fontWeight: 700, border: '1px solid #ddd' }}>Continue Shopping</Link>
              </div>
            </div>
          )}
        </div>

        {step < 3 && (
          <div>
            <Summary />
            <div style={{ marginTop: 12, padding: '14px 16px', background: '#f0f9f0', borderRadius: 3, border: '1px solid #c3e6c3' }}>
              <p style={{ fontSize: 12, color: '#2b4a2b', fontWeight: 600 }}>🔒 Secure Checkout</p>
              <p style={{ fontSize: 11, color: '#555', marginTop: 4 }}>Your payment information is encrypted and never stored on our servers.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
