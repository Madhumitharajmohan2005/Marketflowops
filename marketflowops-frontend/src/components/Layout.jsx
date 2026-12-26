import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">MarketFlowOps</div>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/campaigns">Campaigns</NavLink>
          {/* only reviewers and admins get the Approvals link */}
          {(user.role === 'REVIEWER' || user.role === 'ADMIN') && <NavLink to="/approvals">Approvals</NavLink>}
          {/* NEW: only deployers and admins get the Deployments link */}
          {(user.role === 'DEPLOYER' || user.role === 'ADMIN') && <NavLink to="/deployments">Deployments</NavLink>}
        </nav>
        <div className="lifecycle">Version → Validate → Approve → Deploy → Monitor → Rollback</div>
      </aside>
      <div className="main">
        <header className="topbar">
          <div className="who">
            <span>{user.name}</span>
            <span className={'badge role-' + user.role.toLowerCase()}>{user.role}</span>
          </div>
          <button className="btn secondary" onClick={handleLogout}>Log out</button>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}