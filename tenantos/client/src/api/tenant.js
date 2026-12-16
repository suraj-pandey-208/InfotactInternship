const API_URL = 'http://localhost:5000';

export async function fetchTenantInfo() {
  const res = await fetch(`${API_URL}/api/tenant/info`, {
    headers: { 'x-tenant-host': window.location.hostname },
  });

  if (!res.ok) {
    throw new Error('Workspace not found');
  }
  return res.json();
}