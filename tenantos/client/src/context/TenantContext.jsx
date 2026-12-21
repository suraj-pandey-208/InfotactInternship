import { createContext, useContext, useEffect, useState } from 'react';
import { getSubdomain } from '../utils/tenant';
import { fetchTenantInfo } from '../api/tenant';

const TenantContext = createContext(null);

export function TenantProvider({ children }) {
  const [tenant, setTenant] = useState(null);
  // status: 'loading' | 'ready' | 'error' | 'none'
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    // URL me subdomain nahi hai (sirf localhost)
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

  // Tenant mil jaye to theme lagao
  useEffect(() => {
    if (!tenant) return;

    // CSS variable set: ab poori app me var(--primary) tenant ka color hoga
    document.documentElement.style.setProperty('--primary', tenant.branding.primaryColor);

    // Browser tab ka title bhi tenant ka naam
    document.title = `${tenant.name} | TenantOS`;
  }, [tenant]);

  return (
    <TenantContext.Provider value={{ tenant, status }}>
      {children}
    </TenantContext.Provider>
  );
}

// Kisi bhi component me: const { tenant } = useTenant();
export function useTenant() {
  const ctx = useContext(TenantContext);
  if (!ctx) throw new Error('useTenant sirf TenantProvider ke andar use karo');
  return ctx;
}