export default function Login({ tenant }) {
  const color = tenant.branding.primaryColor;
  const logo = tenant.branding.logoUrl;

  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f3f4f6',
    },
    card: {
      width: 360,
      padding: 32,
      background: '#fff',
      borderRadius: 12,
      boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
      textAlign: 'center',
      borderTop: `6px solid ${color}`, 
    },
    input: {
      display: 'block',
      width: '100%',
      padding: 10,
      marginBottom: 12,
      boxSizing: 'border-box',
      border: '1px solid #d1d5db',
      borderRadius: 6,
    },
    button: {
      width: '100%',
      padding: 10,
      background: color, 
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      cursor: 'pointer',
      fontSize: 16,
    },
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`(${tenant.name})`);
  };

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={handleSubmit}>
        {logo && <img src={logo} alt={tenant.name} style={{ height: 48, marginBottom: 8 }} />}
        <h1 style={{ color, marginTop: 0 }}>{tenant.name}</h1>
        <p style={{ color: '#6b7280' }}>Apne workspace me sign in karo</p>

        <input style={styles.input} type="email" placeholder="Email" required />
        <input style={styles.input} type="password" placeholder="Password" required />

        <button style={styles.button} type="submit">
          Sign in to {tenant.name}
        </button>
      </form>
    </div>
  );
}