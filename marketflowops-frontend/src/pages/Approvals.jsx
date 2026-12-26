import { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { APPROVER_ROLES, decide, listAllApprovals, listApprovalQueue } from '../api';
import '../approvals.css';

export default function Approvals() {
  const { user } = useAuth();
  const canDecide = APPROVER_ROLES.includes(user.role);   // only REVIEWER and ADMIN can decide

  const [queue, setQueue] = useState(null);
  const [history, setHistory] = useState([]);
  const [openId, setOpenId] = useState(null);             // which queue row is expanded
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Load the queue and the decision history together
  async function load() {
    const [q, h] = await Promise.all([listApprovalQueue(), listAllApprovals()]);
    setQueue(q);
    setHistory(h);
  }

  useEffect(() => {
    load();
  }, []);

  // Open or close the review panel for one row
  function toggle(id) {
    setOpenId(openId === id ? null : id);
    setComment('');
    setError('');
  }

  // Send the decision; the rules (separation of duties, comment on reject...) are checked in api.js
  async function submit(campaignId, decision) {
    setBusy(true);
    setError('');
    try {
      await decide(campaignId, decision, comment, user);
      setOpenId(null);
      setComment('');
      await load();
    } catch (err) {
      setError(err.message);      // show the rule that blocked the decision
    } finally {
      setBusy(false);
    }
  }

  if (!queue) return <p className="muted">Loading...</p>;

  return (
    <div>
      <h2>Approval queue</h2>
      <p className="muted">Validated campaigns waiting for a reviewer. Approved campaigns can then be deployed.</p>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Campaign</th><th>Version</th><th>Submitted by</th><th>Readiness</th><th>Change note</th><th></th>
            </tr>
          </thead>
          <tbody>
            {queue.length === 0 && (
              <tr><td colSpan="6" className="empty">Nothing waiting for review.</td></tr>
            )}
            {queue.map((c) => (
              <Fragment key={c.id}>
                <tr>
                  <td><Link className="name-link" to={'/campaigns/' + c.id}>{c.name}</Link></td>
                  <td>v{c.version}</td>
                  <td>{c.createdBy}</td>
                  <td>{c.result.score} / 100</td>
                  <td>{c.changeNote}</td>
                  <td>
                    {canDecide
                      ? <button className="btn secondary" onClick={() => toggle(c.id)}>{openId === c.id ? 'Close' : 'Review'}</button>
                      : <span className="muted">View only</span>}
                  </td>
                </tr>
                {openId === c.id && (
                  <tr className="review-row">
                    <td colSpan="6">
                      <div className="review-panel">
                        <div className="mini-checks">
                          {c.result.checks.map((k) => (
                            <span className="mini-check" key={k.type}>
                              {k.label}: <span className={'lvl lvl-' + k.status.toLowerCase()}>{k.status}</span>
                            </span>
                          ))}
                        </div>
                        <textarea placeholder="Comment (required when rejecting)" value={comment} onChange={(e) => setComment(e.target.value)} />
                        {error && <div className="error">{error}</div>}
                        <div className="review-buttons">
                          <button className="btn approve" disabled={busy} onClick={() => submit(c.id, 'APPROVED')}>Approve</button>
                          <button className="btn reject" disabled={busy} onClick={() => submit(c.id, 'REJECTED')}>Reject</button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="section-gap">Recent decisions</h2>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Campaign</th><th>Version</th><th>Decision</th><th>Reviewer</th><th>Comment</th><th>Date</th></tr>
          </thead>
          <tbody>
            {history.map((a) => (
              <tr key={a.id}>
                <td className="strong">{a.campaignName}</td>
                <td>v{a.versionNo}</td>
                <td><span className={'pill pill-' + a.decision.toLowerCase()}>{a.decision}</span></td>
                <td>{a.approver}</td>
                <td style={{ whiteSpace: 'normal' }}>{a.comment}</td>
                <td>{a.decidedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}