import { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { DEPLOYER_ROLES, deploy, listDeployable, listDeployments, listLive, rollback } from '../api';
import StatusBadge from '../components/StatusBadge.jsx';
import '../approvals.css';
import '../deploy.css';

export default function Deployments() {
  const { user } = useAuth();
  const canDeploy = DEPLOYER_ROLES.includes(user.role);   // only DEPLOYER and ADMIN can release or roll back

  const [ready, setReady] = useState(null);     // approved campaigns waiting to go live
  const [live, setLive] = useState([]);         // campaigns that have a live version
  const [log, setLog] = useState([]);           // full deployment log
  const [rollbackId, setRollbackId] = useState(null);   // which live row has the rollback panel open
  const [target, setTarget] = useState('');     // version chosen to restore
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Load the three tables together
  async function load() {
    const [r, l, d] = await Promise.all([listDeployable(), listLive(), listDeployments()]);
    setReady(r);
    setLive(l);
    setLog(d);
  }

  useEffect(() => {
    load();
  }, []);

  // Deploy an approved campaign (the rules are checked in api.js)
  async function doDeploy(id) {
    setBusy(true);
    setError('');
    try {
      await deploy(id, user);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  // Open the rollback panel with the newest earlier version pre-selected
  function openRollback(c) {
    setRollbackId(rollbackId === c.id ? null : c.id);
    setTarget(String(c.targets[0] || ''));
    setReason('');
    setError('');
  }

  // Restore the chosen earlier version
  async function doRollback(id) {
    setBusy(true);
    setError('');
    try {
      await rollback(id, Number(target), reason, user);
      setRollbackId(null);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!ready) return <p className="muted">Loading...</p>;

  return (
    <div>
      <h2>Deployments</h2>
      <p className="muted">Release approved campaigns, and roll back to an earlier version if something goes wrong.</p>
      {error && <div className="error">{error}</div>}

      <h3>Ready to deploy</h3>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Campaign</th><th>Version</th><th>Readiness</th><th>Approved by</th><th></th></tr>
          </thead>
          <tbody>
            {ready.length === 0 && <tr><td colSpan="5" className="empty">No approved campaigns waiting.</td></tr>}
            {ready.map((c) => (
              <tr key={c.id}>
                <td><Link className="name-link" to={'/campaigns/' + c.id}>{c.name}</Link></td>
                <td>v{c.version}</td>
                <td>{c.result.score} / 100</td>
                <td>{c.approver}</td>
                <td>
                  {canDeploy
                    ? <button className="btn approve" disabled={busy} onClick={() => doDeploy(c.id)}>Deploy</button>
                    : <span className="muted">View only</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="section-gap">Live campaigns</h3>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Campaign</th><th>Live version</th><th>Status</th><th>Updated</th><th></th></tr>
          </thead>
          <tbody>
            {live.length === 0 && <tr><td colSpan="5" className="empty">Nothing is live yet.</td></tr>}
            {live.map((c) => (
              <Fragment key={c.id}>
                <tr>
                  <td><Link className="name-link" to={'/campaigns/' + c.id}>{c.name}</Link></td>
                  <td>v{c.liveVersion}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>{c.updatedAt}</td>
                  <td>
                    {canDeploy
                      ? <button className="btn secondary" onClick={() => openRollback(c)}>{rollbackId === c.id ? 'Close' : 'Roll back'}</button>
                      : <span className="muted">View only</span>}
                  </td>
                </tr>
                {rollbackId === c.id && (
                  <tr className="review-row">
                    <td colSpan="5">
                      {c.targets.length === 0 ? (
                        <span className="muted">No earlier released version to roll back to.</span>
                      ) : (
                        <div className="rollback-row">
                          <span>Restore</span>
                          <select value={target} onChange={(e) => setTarget(e.target.value)}>
                            {c.targets.map((n) => <option key={n} value={n}>v{n}</option>)}
                          </select>
                          <input placeholder="Reason (required)" value={reason} onChange={(e) => setReason(e.target.value)} />
                          <button className="btn warn" disabled={busy} onClick={() => doRollback(c.id)}>Confirm rollback</button>
                        </div>
                      )}
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="section-gap">Deployment log</h3>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Campaign</th><th>Action</th><th>Version</th><th>By</th><th>Date</th><th>Note</th></tr>
          </thead>
          <tbody>
            {log.map((d) => (
              <tr key={d.id}>
                <td className="strong">{d.campaignName}</td>
                <td><span className={'pill pill-' + d.action.toLowerCase()}>{d.action}</span></td>
                <td>v{d.versionNo}</td>
                <td>{d.by}</td>
                <td>{d.at}</td>
                <td style={{ whiteSpace: 'normal' }}>{d.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}