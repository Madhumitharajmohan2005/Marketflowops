import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { FIELDS, MIN_SCORE, createVersion, getCampaign, listVersions, runValidation, validate } from '../api';
import StatusBadge from '../components/StatusBadge.jsx';
import ApprovalHistory from '../components/ApprovalHistory.jsx';
import '../detail.css';

export default function CampaignDetail() {
  const { id } = useParams();            // the :id from the URL /campaigns/:id
  const { user } = useAuth();            // who is logged in
  const canEdit = user.role === 'MARKETER' || user.role === 'ADMIN';   // only these roles can edit

  // State: data the page remembers and redraws when it changes
  const [campaign, setCampaign] = useState(null);
  const [versions, setVersions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);   // version shown in the validation report
  const [compareA, setCompareA] = useState(null);       // the two versions being compared
  const [compareB, setCompareB] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({});
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  // Fetch the campaign and its versions, then pick sensible defaults
  async function load(selectLatest) {
    const [c, vs] = await Promise.all([getCampaign(id), listVersions(id)]);
    setCampaign(c);
    setVersions(vs);
    if (selectLatest || selectedId === null) setSelectedId(vs[0].id);   // vs[0] is the newest version
    if (vs.length > 1) {
      setCompareA(vs[1].id);
      setCompareB(vs[0].id);
    } else {
      setCompareA(vs[0].id);
      setCompareB(vs[0].id);
    }
  }

  // Run load() when the page opens (and if the id changes)
  useEffect(() => {
    load(true);
  }, [id]);

  if (!campaign) return <p className="muted">Loading...</p>;

  // Values worked out from state each time the page draws
  const selected = versions.find((v) => v.id === selectedId) || versions[0];
  const result = validate(selected);                         // score + checks for the selected version
  const vA = versions.find((v) => v.id === compareA);
  const vB = versions.find((v) => v.id === compareB);
  const changed = vA && vB ? FIELDS.filter(([k]) => (vA[k] || '') !== (vB[k] || '')) : [];   // fields that differ

  // Open the "new version" form, pre-filled with the latest version's values
  function openForm() {
    const cur = versions[0];
    setForm(Object.fromEntries(FIELDS.map(([k]) => [k, cur[k] || ''])));
    setNote('');
    setShowForm(true);
  }

  // Save the form as the next version number
  async function saveVersion(e) {
    e.preventDefault();
    setBusy(true);
    await createVersion(id, form, note, user);
    setShowForm(false);
    await load(true);
    setBusy(false);
  }

  // Validate the latest version and set the campaign status
  async function handleValidate() {
    setBusy(true);
    await runValidation(id);
    await load(true);
    setBusy(false);
  }

  return (
    <div>
      <Link to="/campaigns" className="back">&larr; Back to campaigns</Link>
      <div className="detail-head">
        <h2>{campaign.name}</h2>
        <StatusBadge status={campaign.status} />
      </div>
      <p className="muted">
        Owner: {campaign.owner} &middot; Latest version: v{campaign.version}
        {campaign.liveVersion ? ` · Live: v${campaign.liveVersion}` : ''}
      </p>

      {canEdit && (
        <div className="actions">
          <button className="btn" onClick={() => (showForm ? setShowForm(false) : openForm())}>
            {showForm ? 'Cancel' : 'New version'}
          </button>
          <button className="btn secondary" onClick={handleValidate} disabled={busy}>
            Run validation on latest version
          </button>
        </div>
      )}

      {showForm && (
        <form className="card" onSubmit={saveVersion}>
          <h3>New version (starts from v{versions[0].versionNo})</h3>
          <div className="form-grid">
            {FIELDS.map(([key, label]) => (
              <div key={key} className={key === 'body' ? 'wide' : ''}>
                <label>{label}</label>
                {key === 'body' ? (
                  <textarea value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                ) : (
                  <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                )}
              </div>
            ))}
            <div className="wide">
              <label>What changed? (required)</label>
              <input value={note} onChange={(e) => setNote(e.target.value)} required />
            </div>
          </div>
          <button className="btn" disabled={busy}>Save as v{versions[0].versionNo + 1}</button>
        </form>
      )}

      <div className="grid2 mt">
        <div className="card">
          <h3>Version history</h3>
          <div className="vlist">
            {versions.map((v) => (
              <button key={v.id} className={'vitem' + (v.id === selected.id ? ' selected' : '')} onClick={() => setSelectedId(v.id)}>
                <div className="vtop">
                  <span>v{v.versionNo}{v.versionNo === campaign.liveVersion && <span className="live-tag">LIVE</span>}</span>
                  <span className="muted">{v.createdAt}</span>
                </div>
                <div className="vnote">{v.changeNote}</div>
                <div className="muted">by {v.createdBy}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Validation report for v{selected.versionNo}</h3>
          <div className="score-row">
            <div className={'score-box ' + (result.passed ? 'pass' : 'fail')}>
              <div className="score-num">{result.score}</div>
              <div className="muted">/ 100</div>
            </div>
            <div>
              <div className={'verdict ' + (result.passed ? 'pass' : 'fail')}>
                {result.passed ? 'Ready for approval' : 'Not ready'}
              </div>
              <div className="muted">
                Needs {MIN_SCORE}+ and no failed critical check.
                {result.failedCritical > 0 && ` ${result.failedCritical} critical check(s) failed.`}
              </div>
            </div>
          </div>
          <div className="table-wrap">
            <table className="checks">
              <thead>
                <tr><th>Check</th><th>Weight</th><th>Score</th><th>Result</th><th>Details</th></tr>
              </thead>
              <tbody>
                {result.checks.map((c) => (
                  <tr key={c.type}>
                    <td className="strong">{c.label}{c.critical && <span className="muted"> (critical)</span>}</td>
                    <td>{c.weight}%</td>
                    <td>{c.score}</td>
                    <td><span className={'lvl lvl-' + c.status.toLowerCase()}>{c.status}</span></td>
                    <td>{c.notes.length ? <ul className="notes">{c.notes.map((n) => <li key={n}>{n}</li>)}</ul> : <span className="muted">All good</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
            <ApprovalHistory campaignId={id} />

      <div className="card mt">
        <h3>Compare versions</h3>
        <div className="compare-pick">
          <select value={compareA || ''} onChange={(e) => setCompareA(Number(e.target.value))}>
            {versions.map((v) => <option key={v.id} value={v.id}>v{v.versionNo}</option>)}
          </select>
          <span className="muted">compared with</span>
          <select value={compareB || ''} onChange={(e) => setCompareB(Number(e.target.value))}>
            {versions.map((v) => <option key={v.id} value={v.id}>v{v.versionNo}</option>)}
          </select>
        </div>
        {changed.length === 0 && <p className="empty">No differences between these versions.</p>}
        {changed.map(([key, label]) => (
          <div className="diff-row" key={key}>
            <div className="diff-label">{label}</div>
            <div>
              {vA[key] ? <span className="old">{vA[key]}</span> : <span className="empty">empty</span>}
              {' → '}
              {vB[key] ? <span className="new">{vB[key]}</span> : <span className="empty">empty</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}