import { useEffect, useState } from 'react';
import { listApprovals } from '../api';
import '../approvals.css';

// Shows every review decision for one campaign (used on the campaign detail page).
export default function ApprovalHistory({ campaignId }) {
  const [items, setItems] = useState(null);

  // Load this campaign's decisions when the component appears
  useEffect(() => {
    listApprovals(campaignId).then(setItems);
  }, [campaignId]);

  if (!items) return null;

  return (
    <div className="card mt">
      <h3>Approval history</h3>
      {items.length === 0 && <p className="empty">No review decisions yet.</p>}
      <div className="history-list">
        {items.map((a) => (
          <div className="history-item" key={a.id}>
            <div className="history-top">
              <span className={'pill pill-' + a.decision.toLowerCase()}>{a.decision}</span>
              <strong>v{a.versionNo}</strong>
              <span className="muted">by {a.approver} on {a.decidedAt}</span>
            </div>
            <div>{a.comment || <span className="empty">No comment</span>}</div>
          </div>
        ))}
      </div>
    </div>
  );
}