import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { getSubdomain } from './utils/tenant';
import { fetchTenantInfo } from './api/tenant';
import Login from './pages/Login';

export default function App() {
  const [tenant, setTenant] = useState(null); 
  const [error, setError] = useState(null);  
  const subdomain = getSubdomain();

  useEffect(() => {
    if (!subdomain) return; 

    fetchTenantInfo()
      .then(setTenant)
      .catch(() => setError('Workspace not found'));
  }, [subdomain]);

  if (!subdomain) {
    return <h2>Welcome</h2>;
  }

  if (error) return <h2>{error}</h2>;

  if (!tenant) return <p>Loading...</p>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<h1>Login: {tenant.name}</h1>} />
        <Route path="/login" element={<Login tenant={tenant} />} />
      </Routes>
    </BrowserRouter>
  );
}