import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useTenant } from '../context/TenantContext';

export default function Dashboard() {
  const { tenant } = useTenant();
  const { user, logout, can } = useAuth();

  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function loadProjects() {
    api('/api/projects')
      .then(setProjects)
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function addProject(e) {
    e.preventDefault();
    setError('');
    try {
      await api('/api/projects', { method: 'POST', body: { name } });
      setName('');
      loadProjects();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteProject(id) {
    setError('');
    try {
      await api(`/api/projects/${id}`, { method: 'DELETE' });
      loadProjects();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dash">
      <div className="dash-header">
        <h2>{tenant.name}</h2>
        <div>
          {user.name} <span className="badge">{user.role}</span>{' '}
          <button className="btn btn-outline" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Sirf project:create wale ko form dikhega */}
      {can('project:create') && (
        <form className="add-form" onSubmit={addProject}>
          <input
            placeholder="Naya project ka naam"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button className="btn" type="submit">Add</button>
        </form>
      )}

      {error && <p className="error">{error}</p>}

      {projects.map((p) => (
        <div className="project" key={p._id}>
          <span>{p.name}</span>
          {/* Sirf project:delete wale ko delete button dikhega */}
          {can('project:delete') && (
            <button className="btn btn-danger" onClick={() => deleteProject(p._id)}>
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}