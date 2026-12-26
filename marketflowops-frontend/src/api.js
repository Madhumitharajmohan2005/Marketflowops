// Mock data layer. Every function mimics a backend call, so later we only change this file.
const PASSWORD = 'ChangeMe123!';

const USERS = [
  { id: 1, name: 'Admin', email: 'admin@marketflowops.local', role: 'ADMIN' },
  { id: 2, name: 'Maya Marketer', email: 'marketer@marketflowops.local', role: 'MARKETER' },
  { id: 3, name: 'Rahul Reviewer', email: 'reviewer@marketflowops.local', role: 'REVIEWER' },
  { id: 4, name: 'Dev Deployer', email: 'deployer@marketflowops.local', role: 'DEPLOYER' },
];

// The editable content of one campaign version (shown in the form and in the diff).
export const FIELDS = [
  ['headline', 'Headline'],
  ['cta', 'Call to action'],
  ['body', 'Body copy'],
  ['landingUrl', 'Landing page URL'],
  ['seoTitle', 'SEO title'],
  ['metaDescription', 'Meta description'],
  ['h1', 'H1 heading'],
  ['keywords', 'Keywords (comma separated)'],
  ['analyticsId', 'Analytics ID'],
  ['pixelId', 'Pixel ID'],
  ['links', 'Links (comma separated)'],
];

const EMPTY = Object.fromEntries(FIELDS.map(([k]) => [k, '']));

// ---------- sample data ----------
let campaigns = [
  { id: 1, name: 'Diwali Sale 2026', owner: 'Maya Marketer', status: 'DEPLOYED', updatedAt: '2026-11-02', liveVersion: 3 },
  { id: 2, name: 'Winter Webinar Series', owner: 'Maya Marketer', status: 'APPROVED', updatedAt: '2026-11-08', liveVersion: null },
  { id: 3, name: 'Product Launch Landing Page', owner: 'Maya Marketer', status: 'VALIDATED', updatedAt: '2026-11-10', liveVersion: null },
  { id: 4, name: 'Newsletter Re-engagement', owner: 'Maya Marketer', status: 'FAILED_VALIDATION', updatedAt: '2026-11-11', liveVersion: null },
  { id: 5, name: 'Year-End Referral Offer', owner: 'Maya Marketer', status: 'DRAFT', updatedAt: '2026-11-12', liveVersion: null },
];

const diwali = {
  headline: 'Big Diwali Savings Are Here',
  cta: 'Shop now',
  body: 'Light up your home this festive season with up to 40% off on gifts, decor and electronics. Offer valid till 15 November.',
  landingUrl: 'https://example.com/diwali',
  seoTitle: 'Diwali Sale 2026 - Up to 40% Off on Gifts, Decor and Electronics',
  metaDescription: 'Celebrate Diwali with up to 40% off on gifts, home decor and electronics. Free delivery on orders above Rs 999. Shop the festive sale today.',
  h1: 'Diwali Sale 2026',
  keywords: 'diwali sale, festive offers, diwali gifts, home decor',
  analyticsId: 'G-DIWALI26',
  pixelId: 'PX-10021',
  links: 'https://example.com/diwali, https://example.com/terms, https://example.com/stores',
};

let versions = [
  { id: 1, campaignId: 1, versionNo: 1, createdBy: 'Maya Marketer', createdAt: '2026-10-05', changeNote: 'Initial draft',
    ...diwali, seoTitle: 'Diwali Sale', pixelId: '', links: 'https://example.com/diwali, http://example.com/broken-terms' },
  { id: 2, campaignId: 1, versionNo: 2, createdBy: 'Maya Marketer', createdAt: '2026-10-20', changeNote: 'Added pixel and fixed terms link',
    ...diwali, seoTitle: 'Diwali Sale 2026 - Gifts, Decor and Electronics' },
  { id: 3, campaignId: 1, versionNo: 3, createdBy: 'Maya Marketer', createdAt: '2026-11-01', changeNote: 'Final copy and discount update', ...diwali },
  { id: 4, campaignId: 2, versionNo: 1, createdBy: 'Maya Marketer', createdAt: '2026-11-03', changeNote: 'Initial draft',
    ...EMPTY, headline: 'Join our Winter Webinar Series', cta: 'Register', body: 'Learn marketing analytics from industry experts.',
    landingUrl: 'https://example.com/webinars', seoTitle: 'Winter Webinars', h1: 'Winter Webinar Series', keywords: 'webinar', analyticsId: 'G-WEB26' },
  { id: 5, campaignId: 2, versionNo: 2, createdBy: 'Maya Marketer', createdAt: '2026-11-08', changeNote: 'Completed SEO and tracking',
    headline: 'Join our Winter Webinar Series', cta: 'Register free',
    body: 'Learn marketing analytics, SEO and campaign governance from industry experts in four live sessions this winter.',
    landingUrl: 'https://example.com/webinars', seoTitle: 'Winter Webinar Series 2026 - Free Marketing Analytics Sessions',
    metaDescription: 'Four live sessions on marketing analytics, SEO and campaign governance with industry experts. Register free today.',
    h1: 'Winter Webinar Series', keywords: 'webinar, marketing analytics', analyticsId: 'G-WEB26', pixelId: 'PX-20034',
    links: 'https://example.com/webinars, https://example.com/speakers' },
  { id: 6, campaignId: 3, versionNo: 1, createdBy: 'Maya Marketer', createdAt: '2026-11-10', changeNote: 'Initial draft',
    headline: 'Meet the new Aurora Smart Watch', cta: 'Pre-order now',
    body: 'Aurora tracks your health, sleep and workouts for up to ten days on a single charge. Pre-order today.',
    landingUrl: 'https://example.com/aurora', seoTitle: 'Aurora Smart Watch - Ten Day Battery and Health Tracking',
    metaDescription: 'Meet Aurora, the smart watch with ten day battery life, sleep tracking and workout insights. Pre-order now and get a free strap.',
    h1: 'Aurora Smart Watch', keywords: 'smart watch, aurora, health tracker', analyticsId: 'G-AURORA', pixelId: '',
    links: 'https://example.com/aurora, https://example.com/specs' },
  { id: 7, campaignId: 4, versionNo: 1, createdBy: 'Maya Marketer', createdAt: '2026-11-09', changeNote: 'Initial draft',
    ...EMPTY, headline: 'We miss you', cta: 'Come back', body: 'It has been a while. Here is a special offer just for you.',
    landingUrl: 'https://example.com/welcome-back', seoTitle: 'Welcome back', h1: 'We miss you', links: 'https://example.com/welcome-back' },
  { id: 8, campaignId: 4, versionNo: 2, createdBy: 'Maya Marketer', createdAt: '2026-11-11', changeNote: 'Reworked copy and SEO',
    headline: 'We miss you - here is 20% off', cta: 'Claim my offer',
    body: 'It has been a while since your last visit. Here is a special 20% offer to welcome you back to the store.',
    landingUrl: 'https://example.com/welcome-back', seoTitle: 'Welcome Back - 20% Off Your Next Order at Example Store',
    metaDescription: 'Welcome back to Example Store. Enjoy 20% off your next order with this limited time offer, valid for seven days.',
    h1: 'We miss you', keywords: 'welcome back, discount', analyticsId: '', pixelId: '',
    links: 'https://example.com/welcome-back, https://example.com/unsubscribe' },
  { id: 9, campaignId: 5, versionNo: 1, createdBy: 'Maya Marketer', createdAt: '2026-11-12', changeNote: 'Initial draft',
    ...EMPTY, headline: 'Refer a friend, earn rewards', cta: 'Invite friends', landingUrl: 'https://example.com/refer', h1: 'Refer and earn' },
];

// ---------- validation engine (mirrors the Readiness Score sheet) ----------
export const MIN_SCORE = 80;
export const CRITICAL_PASS_MARK = 50;

const csv = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean);
const goodLink = (u) => /^https:\/\/\S+$/.test(u) && !u.includes('broken');
const level = (score) => (score === 100 ? 'PASS' : score >= CRITICAL_PASS_MARK ? 'WARN' : 'FAIL');

export function validate(v) {
  const checks = [];

  // SEO (weight 30, critical): 4 rules x 25 points
  let seo = 0;
  const seoNotes = [];
  const tl = (v.seoTitle || '').length;
  if (tl >= 30 && tl <= 60) seo += 25; else seoNotes.push(`SEO title should be 30-60 characters (now ${tl})`);
  const ml = (v.metaDescription || '').length;
  if (ml >= 70 && ml <= 160) seo += 25; else seoNotes.push(`Meta description should be 70-160 characters (now ${ml})`);
  if ((v.h1 || '').trim()) seo += 25; else seoNotes.push('H1 heading is missing');
  if (csv(v.keywords).length >= 3) seo += 25; else seoNotes.push('Add at least 3 keywords');
  checks.push({ type: 'SEO', label: 'SEO elements', weight: 30, critical: true, score: seo, notes: seoNotes });

  // Links (weight 25, critical): share of stored links that are valid https links
  const links = csv(v.links);
  const bad = links.filter((u) => !goodLink(u));
  const linkScore = links.length ? Math.round(((links.length - bad.length) / links.length) * 100) : 0;
  const linkNotes = links.length ? bad.map((u) => `Broken or insecure link: ${u}`) : ['No links added'];
  checks.push({ type: 'LINKS', label: 'Link validity', weight: 25, critical: true, score: linkScore, notes: linkNotes });

  // Tracking (weight 25, critical): analytics ID 50 + pixel ID 50
  let trk = 0;
  const trkNotes = [];
  if ((v.analyticsId || '').trim()) trk += 50; else trkNotes.push('Analytics ID is missing');
  if ((v.pixelId || '').trim()) trk += 50; else trkNotes.push('Pixel ID is missing');
  checks.push({ type: 'TRACKING', label: 'Tracking tags', weight: 25, critical: true, score: trk, notes: trkNotes });

  // Required content (weight 20, not critical): 4 rules x 25 points
  let con = 0;
  const conNotes = [];
  if ((v.headline || '').trim()) con += 25; else conNotes.push('Headline is missing');
  if ((v.cta || '').trim()) con += 25; else conNotes.push('Call to action is missing');
  if ((v.body || '').trim().length >= 50) con += 25; else conNotes.push('Body copy should be at least 50 characters');
  if (goodLink(v.landingUrl || '')) con += 25; else conNotes.push('Landing page URL must be a valid https link');
  checks.push({ type: 'CONTENT', label: 'Required content', weight: 20, critical: false, score: con, notes: conNotes });

  checks.forEach((c) => { c.status = level(c.score); });
  const score = Math.round(checks.reduce((s, c) => s + (c.weight * c.score) / 100, 0));
  const failedCritical = checks.filter((c) => c.critical && c.score < CRITICAL_PASS_MARK).length;
  return { checks, score, failedCritical, passed: score >= MIN_SCORE && failedCritical === 0 };
}

// ---------- helpers ----------
const delay = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 250));
const latest = (campaignId) =>
  versions.filter((v) => v.campaignId === campaignId).sort((a, b) => b.versionNo - a.versionNo)[0];
const decorate = (c) => {
  const cur = latest(c.id);
  return { ...c, version: cur.versionNo, score: c.status === 'DRAFT' ? null : validate(cur).score };
};
const today = () => new Date().toISOString().slice(0, 10);

// ---------- public API ----------
export async function login(email, password) {
  const user = USERS.find((u) => u.email === email.trim().toLowerCase());
  if (!user || password !== PASSWORD) {
    await delay();
    throw new Error('Invalid email or password');
  }
  return delay({ token: 'mock-token-' + user.id, ...user });
}

export async function listCampaigns() {
  return delay(campaigns.map(decorate));
}

export async function getCampaign(id) {
  const c = campaigns.find((x) => x.id === Number(id));
  if (!c) throw new Error('Campaign not found');
  return delay(decorate(c));
}

export async function listVersions(campaignId) {
  return delay(
    versions.filter((v) => v.campaignId === Number(campaignId)).sort((a, b) => b.versionNo - a.versionNo)
  );
}

export async function createCampaign({ name }, user) {
  const id = campaigns.length + 1;
  campaigns = [{ id, name, owner: user.name, status: 'DRAFT', updatedAt: today(), liveVersion: null }, ...campaigns];
  versions = [...versions, { id: versions.length + 1, campaignId: id, versionNo: 1, createdBy: user.name,
    createdAt: today(), changeNote: 'Initial draft', ...EMPTY }];
  return delay(decorate(campaigns[0]));
}

export async function createVersion(campaignId, fields, changeNote, user) {
  const cur = latest(Number(campaignId));
  const v = { id: versions.length + 1, campaignId: Number(campaignId), versionNo: cur.versionNo + 1,
    createdBy: user.name, createdAt: today(), changeNote, ...fields };
  versions = [...versions, v];
  campaigns = campaigns.map((c) => (c.id === Number(campaignId) ? { ...c, status: 'DRAFT', updatedAt: today() } : c));
  return delay(v);
}

export async function runValidation(campaignId) {
  const cur = latest(Number(campaignId));
  const result = validate(cur);
  const status = result.passed ? 'VALIDATED' : 'FAILED_VALIDATION';
  campaigns = campaigns.map((c) => (c.id === Number(campaignId) ? { ...c, status, updatedAt: today() } : c));
  return delay(result);
}

export const DEMO_USERS = USERS;
export const DEMO_PASSWORD = PASSWORD;

// =====================================================================
// STEP 3: APPROVALS (Version -> Validate -> APPROVE)
// =====================================================================
export const APPROVER_ROLES = ['REVIEWER', 'ADMIN'];

// One more validated campaign, so the approval queue has two items to review.
campaigns = [...campaigns, { id: 6, name: 'Black Friday Email Blitz', owner: 'Maya Marketer', status: 'VALIDATED', updatedAt: '2026-11-13', liveVersion: null }];
versions = [...versions, {
  id: 10, campaignId: 6, versionNo: 1, createdBy: 'Maya Marketer', createdAt: '2026-11-13', changeNote: 'Initial draft',
  headline: 'Black Friday: Our Biggest Offers of the Year', cta: 'See the deals',
  body: 'Four days of our biggest discounts across every category. Early access for newsletter subscribers starts Thursday at 8 pm.',
  landingUrl: 'https://example.com/black-friday', seoTitle: 'Black Friday 2026 - Biggest Offers of the Year at Example',
  metaDescription: 'Shop the biggest Black Friday offers of the year. Four days of deep discounts with early access for subscribers. See every deal here.',
  h1: 'Black Friday 2026', keywords: 'black friday, offers, deals, discounts', analyticsId: 'G-BF26', pixelId: 'PX-30077',
  links: 'https://example.com/black-friday, https://example.com/terms',
}];

// Each decision keeps who decided, which version, and why (this is the audit trail).
let approvals = [
  { id: 1, campaignId: 1, versionNo: 1, decision: 'REJECTED', comment: 'Fix the SEO title, add the pixel and replace the broken terms link.', approver: 'Rahul Reviewer', decidedAt: '2026-10-06' },
  { id: 2, campaignId: 1, versionNo: 3, decision: 'APPROVED', comment: 'Ready for launch.', approver: 'Rahul Reviewer', decidedAt: '2026-11-01' },
  { id: 3, campaignId: 2, versionNo: 2, decision: 'APPROVED', comment: 'Good to go.', approver: 'Rahul Reviewer', decidedAt: '2026-11-09' },
];

// Campaigns waiting for a reviewer: status VALIDATED, with the latest version's validation result.
export async function listApprovalQueue() {
  const items = campaigns
    .filter((c) => c.status === 'VALIDATED')
    .map((c) => {
      const v = latest(c.id);
      return { ...decorate(c), createdBy: v.createdBy, changeNote: v.changeNote, result: validate(v) };
    });
  return delay(items);
}

export async function listApprovals(campaignId) {
  return delay(approvals.filter((a) => a.campaignId === Number(campaignId)));
}

export async function listAllApprovals() {
  return delay(approvals.map((a) => ({ ...a, campaignName: campaigns.find((c) => c.id === a.campaignId).name })));
}

// The governance rules live here (later they move to the Spring Boot backend).
export async function decide(campaignId, decision, comment, user) {
  const id = Number(campaignId);
  if (!APPROVER_ROLES.includes(user.role)) throw new Error('Your role cannot review campaigns');
  const c = campaigns.find((x) => x.id === id);
  if (!c || c.status !== 'VALIDATED') throw new Error('Only validated campaigns can be reviewed');
  const v = latest(id);
  if (v.createdBy === user.name) throw new Error('Separation of duties: you cannot review a version you created');
  if (decision === 'APPROVED' && !validate(v).passed) throw new Error('This version no longer passes validation');
  if (decision === 'REJECTED' && !comment.trim()) throw new Error('A comment is required when rejecting');

  approvals = [
    { id: approvals.length + 1, campaignId: id, versionNo: v.versionNo, decision, comment: comment.trim(), approver: user.name, decidedAt: today() },
    ...approvals,
  ];
  // Approved -> APPROVED. Rejected -> back to DRAFT so the marketer can fix and re-validate.
  campaigns = campaigns.map((x) => (x.id === id ? { ...x, status: decision === 'APPROVED' ? 'APPROVED' : 'DRAFT', updatedAt: today() } : x));
  return delay(true);
}

export const DEPLOYER_ROLES = ['DEPLOYER', 'ADMIN'];

// Diwali v2 was approved earlier too, so its release is consistent with the approval trail.
approvals = [
  ...approvals,
  { id: 4, campaignId: 1, versionNo: 2, decision: 'APPROVED', comment: 'Fixed the pixel and terms link.', approver: 'Rahul Reviewer', decidedAt: '2026-10-20' },
];

// Every release and rollback is logged: what, which version, who, when and why.
let deployments = [
  { id: 1, campaignId: 1, versionNo: 2, action: 'DEPLOY', by: 'Dev Deployer', at: '2026-10-21', note: 'First release' },
  { id: 2, campaignId: 1, versionNo: 3, action: 'DEPLOY', by: 'Dev Deployer', at: '2026-11-02', note: 'Released final copy' },
];

const isApproved = (campaignId, versionNo) =>
  approvals.some((a) => a.campaignId === campaignId && a.versionNo === versionNo && a.decision === 'APPROVED');

// Approved campaigns waiting to go live.
export async function listDeployable() {
  const items = campaigns
    .filter((c) => c.status === 'APPROVED')
    .map((c) => {
      const v = latest(c.id);
      const approval = approvals.find((a) => a.campaignId === c.id && a.versionNo === v.versionNo && a.decision === 'APPROVED');
      return { ...decorate(c), approver: approval ? approval.approver : '-', result: validate(v) };
    });
  return delay(items);
}

// Campaigns that have a live version, with the earlier releases we could roll back to.
export async function listLive() {
  const items = campaigns
    .filter((c) => c.liveVersion !== null)
    .map((c) => {
      const released = [...new Set(deployments.filter((d) => d.campaignId === c.id && d.action === 'DEPLOY').map((d) => d.versionNo))];
      const targets = released.filter((n) => n !== c.liveVersion).sort((a, b) => b - a);
      return { ...decorate(c), targets };
    });
  return delay(items);
}

export async function listDeployments() {
  return delay(
    [...deployments].reverse().map((d) => ({ ...d, campaignName: campaigns.find((c) => c.id === d.campaignId).name }))
  );
}

// Deploy rules: right role, campaign APPROVED, and that exact version has an APPROVED decision.
export async function deploy(campaignId, user) {
  const id = Number(campaignId);
  if (!DEPLOYER_ROLES.includes(user.role)) throw new Error('Your role cannot deploy campaigns');
  const c = campaigns.find((x) => x.id === id);
  if (!c || c.status !== 'APPROVED') throw new Error('Only approved campaigns can be deployed');
  const v = latest(id);
  if (!isApproved(id, v.versionNo)) throw new Error('This version has no approval on record');

  deployments = [...deployments, { id: deployments.length + 1, campaignId: id, versionNo: v.versionNo, action: 'DEPLOY', by: user.name, at: today(), note: 'Released v' + v.versionNo }];
  campaigns = campaigns.map((x) => (x.id === id ? { ...x, status: 'DEPLOYED', liveVersion: v.versionNo, updatedAt: today() } : x));
  return delay(true);
}

// Rollback rules: right role, a reason, and the target must be a version that was live before.
export async function rollback(campaignId, targetVersionNo, reason, user) {
  const id = Number(campaignId);
  if (!DEPLOYER_ROLES.includes(user.role)) throw new Error('Your role cannot roll back campaigns');
  const c = campaigns.find((x) => x.id === id);
  if (!c || c.liveVersion === null) throw new Error('This campaign is not live');
  if (!reason.trim()) throw new Error('A reason is required for a rollback');
  const wasLive = deployments.some((d) => d.campaignId === id && d.action === 'DEPLOY' && d.versionNo === targetVersionNo);
  if (!wasLive || targetVersionNo === c.liveVersion) throw new Error('Choose an earlier version that was released before');

  deployments = [...deployments, { id: deployments.length + 1, campaignId: id, versionNo: targetVersionNo, action: 'ROLLBACK', by: user.name, at: today(), note: reason.trim() }];
  campaigns = campaigns.map((x) => (x.id === id ? { ...x, status: 'ROLLED_BACK', liveVersion: targetVersionNo, updatedAt: today() } : x));
  return delay(true);
}
// =====================================================================
// STEP 5: MONITOR (numbers for the dashboard charts)
// =====================================================================
export async function getMetrics() {
  const list = campaigns.map(decorate);
  const name = (id) => campaigns.find((c) => c.id === id).name;

  // Headline numbers
  const scored = list.filter((c) => c.score !== null);
  const passRate = scored.length ? Math.round((scored.filter((c) => c.score >= MIN_SCORE).length / scored.length) * 100) : 0;
  const deploys = deployments.filter((d) => d.action === 'DEPLOY').length;
  const rollbacks = deployments.filter((d) => d.action === 'ROLLBACK').length;
  const rollbackRate = deploys ? Math.round((rollbacks / deploys) * 100) : 0;
  const approved = approvals.filter((a) => a.decision === 'APPROVED').length;
  const approvalRate = approvals.length ? Math.round((approved / approvals.length) * 100) : 0;

  // Deployments and rollbacks per month
  const byMonth = {};
  deployments.forEach((d) => {
    const m = d.at.slice(0, 7);
    byMonth[m] = byMonth[m] || { month: m, deploys: 0, rollbacks: 0 };
    if (d.action === 'DEPLOY') byMonth[m].deploys += 1; else byMonth[m].rollbacks += 1;
  });
  const months = Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month));

  // Latest approvals and releases, newest first
  const activity = [
    ...approvals.map((a) => ({ date: a.decidedAt, kind: a.decision, text: `${a.approver} ${a.decision.toLowerCase()} ${name(a.campaignId)} v${a.versionNo}` })),
    ...deployments.map((d) => ({ date: d.at, kind: d.action, text: `${d.by} ${d.action === 'DEPLOY' ? 'deployed' : 'rolled back'} ${name(d.campaignId)} to v${d.versionNo}` })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);

  return delay({ campaigns: list, kpis: { passRate, approvalRate, rollbackRate, deploys, rollbacks }, months, activity });
}