import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { supabase } from '../lib/supabase';
import { userLoginRequest, userLoginSuccess, userLoginFail } from '../store/slices/userSlice';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo, loading, error } = useSelector((state) => state.user);
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  const ADMIN_EMAILS = ['simon.justice.gh@gmail.com'];

  useEffect(() => {
    if (userInfo) {
      if (userInfo.isAdmin)  navigate('/admin/dashboard');
      else if (userInfo.isVendor) navigate('/vendor/dashboard');
      else navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(userLoginRequest());
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      dispatch(userLoginFail(authError.message));
      return;
    }

    const isAdmin = ADMIN_EMAILS.includes(data.user.email);
    const baseInfo = {
      id:    data.user.id,
      name:  data.user.user_metadata?.name || data.user.email.split('@')[0],
      email: data.user.email,
      token: data.session.access_token,
      isAdmin,
    };

    // Check if this user has vendor portal access
    if (!isAdmin) {
      const { data: artisan } = await supabase
        .from('artisans')
        .select('id, name, has_portal_access, portal_permissions')
        .eq('email', data.user.email)
        .eq('has_portal_access', true)
        .maybeSingle();

      if (artisan) {
        dispatch(userLoginSuccess({
          ...baseInfo,
          name: artisan.name || baseInfo.name,
          isVendor: true,
          artisanId: artisan.id,
          vendorPermissions: artisan.portal_permissions || ['products', 'orders', 'profile'],
        }));
        return;
      }
    }

    dispatch(userLoginSuccess(baseInfo));
  };

  const inp = { width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '11px 14px', fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box', fontFamily: 'inherit' };
  const lbl = { display: 'block', fontSize: 12, fontWeight: 700, color: '#555', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' };

  return (
    <div style={{ maxWidth: 420, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: '#2b4a2b', marginBottom: 6 }}>Welcome back</div>
        <p style={{ fontSize: 14, color: '#888' }}>Sign in to your Ghana Art Market account</p>
      </div>

      {error && (
        <div style={{ background: '#fdecea', border: '1px solid #ef9a9a', borderRadius: 6, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#c62828' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 8, padding: 32 }}>
        <div style={{ marginBottom: 18 }}>
          <label style={lbl}>Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" style={inp} />
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <label style={{ ...lbl, marginBottom: 0 }}>Password</label>
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              style={{ background: 'none', border: 'none', fontSize: 12, color: '#a08c5b', cursor: 'pointer', fontWeight: 600 }}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" style={inp} />
        </div>

        <button type="submit" disabled={loading}
          style={{ width: '100%', background: loading ? '#ccc' : '#2b4a2b', color: '#fff', border: 'none', padding: '13px', borderRadius: 4, fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'SIGNING IN…' : 'SIGN IN'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#888' }}>
          Don't have an account?{' '}
          <Link to={redirect !== '/' ? `/register?redirect=${redirect}` : '/register'} style={{ color: '#2b4a2b', fontWeight: 700, textDecoration: 'none' }}>Create one</Link>
        </div>
      </form>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
        <div style={{ flex: 1, height: 1, background: '#eee' }} />
        <span style={{ fontSize: 12, color: '#bbb' }}>or continue with</span>
        <div style={{ flex: 1, height: 1, background: '#eee' }} />
      </div>

      <button onClick={() => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + redirect } })}
        style={{ width: '100%', background: '#fff', border: '1px solid #ddd', borderRadius: 4, padding: '11px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#333' }}>
        <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/><path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.32-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.68 28.18A13.98 13.98 0 0 1 10.8 24c0-1.45.25-2.86.88-4.18v-5.7H4.34A23.93 23.93 0 0 0 0 24c0 3.87.93 7.54 2.59 10.79l7.09-5.52.97-1.09z"/><path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.34 5.7c1.74-5.2 6.59-9.07 12.32-9.07z"/></svg>
        Continue with Google
      </button>
    </div>
  );
}
