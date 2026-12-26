import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';                       // NEW: for clickable links
import { useAuth } from '../AuthContext.jsx';
import { createCampaign, listCampaigns } from '../api';
import StatusBadge from '../components/StatusBadge.jsx';

export default function Campaigns() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');

  const canCreate = user.role === 'MARKETER' || user.role === 'ADMIN';

  useEffect(() => {
    listCampaigns().then(setCampaigns);
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    const created = await createCampaign({ name }, user);
    setCampaigns((prev) => [created, ...prev]);
    setName('');
    setShowForm(false);
  }

  if (!campaigns) return <p className="muted">Loading...</p>;

  return (
    <div>
      <div className="page-head">
        <h2>Campaigns</h2>
        {canCreate && (
          <button className="btn" onClick={() => setShowForm((s) => !s)}>
            {showForm ? 'Cancel' : 'New campaign'}
          </button>
        )}
      </div>

      {showForm && (
        <form className="card inline-form" onSubmit={handleCreate}>
          <input placeholder="Campaign name" value={name} onChange={(e) => setName(e.target.value)} required />
          <button className="btn">Create draft</button>
        </form>
      )}

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Version</th>
              <th>Readiness</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id}>
                {/* NEW: the name is a link to /campaigns/<id> */}
                <td><Link className="name-link" to={'/campaigns/' + c.id}>{c.name}</Link></td>
                <td>{c.owner}</td>
                <td><StatusBadge status={c.status} /></td>
                <td>v{c.version}</td>
                <td>{c.score === null ? '-' : c.score + ' / 100'}</td>
                <td>{c.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!canCreate && <p className="muted note">Your role ({user.role}) can view campaigns but not create them.</p>}
    </div>
  );
}