
export function getSubdomain() {
  const hostname = window.location.hostname; 
  const parts = hostname.split('.');

  if (parts.length > 1 && parts[0] !== 'www') {
    return parts[0];
  }
  return null;
}