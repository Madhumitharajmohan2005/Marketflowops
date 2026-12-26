import { useEffect, useState } from 'react';
import { MIN_SCORE, getMetrics } from '../api';
import '../monitor.css';

// Label and colour for each lifecycle status
const STATUS = {
  DRAFT: ['Draft', '#9ca3af'],
  VALIDATED: ['Validated', '#2f5bb7'],
  APPROVED: ['Approved', '#f59e0b'],
  DEPLOYED: ['Deployed', '#16a34a'],
  FAILED_VALIDATION: ['Failed validation', '#dc2626'],
  ROLLED_BACK: ['Rolled back', '#ea580c'],
};

// One headline number
function Kpi({ value, label }) {
  return (
    <div className="card stat">
      <div className="stat-value">{value}</div>
      <div className="muted">{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const [m, setM] = useState(null);

  useEffect(() => {
    getMetrics().then(setM);
  }, []);

  if (!m) return <p className="muted">Loading...</p>;

  const { campaigns, kpis, months, activity } = m;
  const scored = campaigns.filter((c) => c.score !== null);
  const avg = scored.length ? Math.round(scored.reduce((s, c) => s + c.score, 0) / scored.length) : '-';

  // Donut chart: one arc per status, sized by how many campaigns have it
  const parts = Object.entries(STATUS)
    .map(([key, [label, color]]) => ({ key, label, color, count: campaigns.filter((c) => c.status === key).length }))
    .filter((p) => p.count > 0);
  const R = 60;
  const CIRC = 2 * Math.PI * R;
  let used = 0;
  const arcs = parts.map((p) => {
    const len = (p.count / campaigns.length) * CIRC;
    const arc = { ...p, len, offset: used };
    used += len;
    return arc;
  });

  // Column chart: the tallest bar fills the chart height
  const tallest = Math.max(1, ...months.flatMap((x) => [x.deploys, x.rollbacks]));
  const monthName = (ym) => new Date(ym + '-01').toLocaleString('en', { month: 'short', year: 'numeric' });

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="kpis">
        <Kpi value={campaigns.length} label="Total campaigns" />
        <Kpi value={avg} label="Average readiness score" />
        <Kpi value={kpis.passRate + '%'} label={`Validation pass rate (${MIN_SCORE}+)`} />
        <Kpi value={kpis.approvalRate + '%'} label="Approval rate" />
        <Kpi value={kpis.deploys} label="Deployments" />
        <Kpi value={kpis.rollbackRate + '%'} label="Rollback rate" />
      </div>

      <div className="charts">
        <div className="card">
          <h3 className="chart-title">Readiness score by campaign</h3>
          <p className="muted chart-sub">Green passes. The dashed line marks the minimum score of {MIN_SCORE}.</p>
          {campaigns.map((c) => (
            <div className="bar-row" key={c.id}>
              <div className="bar-name" title={c.name}>{c.name}</div>
              <div className="bar-track">
                {c.score !== null && <div className={'bar-fill ' + (c.score >= MIN_SCORE ? 'good' : 'low')} style={{ width: c.score + '%' }} />}
                <div className="threshold" />
              </div>
              <div className="bar-val">{c.score === null ? '-' : c.score}</div>
            </div>
          ))}
          <div className="legend-note">A dash means the campaign has not been validated yet.</div>
        </div>

        <div className="card">
          <h3 className="chart-title">Campaigns by status</h3>
          <p className="muted chart-sub">Where every campaign sits in the lifecycle.</p>
          <div className="donut-wrap">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle cx="90" cy="90" r={R} fill="none" stroke="#eceff5" strokeWidth="22" />
              {arcs.map((a) => (
                <circle key={a.key} cx="90" cy="90" r={R} fill="none" stroke={a.color} strokeWidth="22"
                  strokeDasharray={`${a.len} ${CIRC - a.len}`} strokeDashoffset={-a.offset} transform="rotate(-90 90 90)" />
              ))}
              <text x="90" y="92" textAnchor="middle" className="donut-center">{campaigns.length}</text>
              <text x="90" y="112" textAnchor="middle" className="donut-sub">campaigns</text>
            </svg>
            <div className="legend">
              {parts.map((p) => (
                <div className="legend-item" key={p.key}>
                  <span className="swatch" style={{ background: p.color }} />
                  {p.label}: <strong>{p.count}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="charts">
        <div className="card">
          <h3 className="chart-title">Deployments and rollbacks by month</h3>
          <p className="muted chart-sub">Releases going live compared with releases pulled back.</p>
          <div className="cols">
            {months.map((x) => (
              <div className="col-group" key={x.month}>
                <div className="col-pair">
                  <div className="col dep" style={{ height: (x.deploys / tallest) * 100 + '%' }}>{x.deploys || ''}</div>
                  <div className="col rb" style={{ height: (x.rollbacks / tallest) * 100 + '%' }}>{x.rollbacks || ''}</div>
                </div>
                <div className="col-label">{monthName(x.month)}</div>
              </div>
            ))}
          </div>
          <div className="key">
            <span><span className="swatch" style={{ background: '#2f5bb7' }} /> Deployments</span>
            <span><span className="swatch" style={{ background: '#ea580c' }} /> Rollbacks</span>
          </div>
        </div>

        <div className="card">
          <h3 className="chart-title">Recent activity</h3>
          <p className="muted chart-sub">Latest approvals and releases.</p>
          <div className="act">
            {activity.map((a, i) => (
              <div className="act-item" key={i}>
                <span className={'act-pill act-' + a.kind}>{a.kind}</span>
                <span>{a.text}</span>
                <span className="act-date">{a.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}