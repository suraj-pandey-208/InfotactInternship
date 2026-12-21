import { useTenant } from '../context/TenantContext';

export default function Login() {
  const { tenant } = useTenant();
  const logo = tenant.branding.logoUrl;

  // Abhi sirf UI hai, asli login Day 4 me aayega
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login logic Day 4 me aayega (${tenant.name})`);
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        {logo && <img className="login-logo" src={logo} alt={tenant.name} />}
        <h1>{tenant.name}</h1>
        <p className="subtitle">Apne workspace me sign in karo</p>

        <input className="login-input" type="email" placeholder="Email" required />
        <input className="login-input" type="password" placeholder="Password" required />

        <button className="login-btn" type="submit">
          Sign in to {tenant.name}
        </button>
      </form>
    </div>
  );
}