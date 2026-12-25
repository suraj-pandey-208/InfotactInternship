import { createContext, useContext, useEffect, useState } from 'react';
import { getSubdomain } from '../utils/tenant';
import { fetchTenantInfo } from '../api/tenant';

const TenantContext = createContext(null);

export function TenantProvider({ children }) {
  const [tenant, setTenant] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!getSubdomain()) {
      setStatus('none');
      return;
    }

    fetchTenantInfo()
      .then((data) => {
        setTenant(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  useEffect(() => {
    if (!tenant) return;

    document.documentElement.style.setProperty('--primary', tenant.branding.primaryColor);

    document.title = `${tenant.name} | TenantOS`;
  }, [tenant]);

  return (
    <TenantContext.Provider value={{ tenant, status }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const ctx = useContext(TenantContext);
  if (!ctx) throw new Error('useTenant sirf TenantProvider ke andar use karo');
  return ctx;
}