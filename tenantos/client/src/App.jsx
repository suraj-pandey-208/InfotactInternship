import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTenant } from './context/TenantContext';
import Login from './pages/Login';

export default function App() {
  const { status } = useTenant();

  if (status === 'loading') return <p className="center-msg">Loading...</p>;
  if (status === 'none') {
    return (
      <h2 className="center-msg">
        TenantOS me welcome! Apni company ka URL kholo (jaise acme.localhost:5173)
      </h2>
    );
  }
  if (status === 'error') return <h2 className="center-msg">Workspace not found</h2>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}