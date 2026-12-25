import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useTenant } from '../context/TenantContext';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { tenant } = useTenant();
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const logo = tenant.branding.logoUrl;

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        {logo && <img className="login-logo" src={logo} alt={tenant.name} />}
        <h1>{tenant.name}</h1>
        <p className="subtitle">Apne workspace me sign in karo</p>

        <input
          className="login-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button className="login-btn" type="submit" disabled={busy}>
          {busy ? 'Signing in...' : `Sign in to ${tenant.name}`}
        </button>
      </form>
    </div>
  );
}