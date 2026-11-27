import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Building2,
  CalendarCheck,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Contact,
  FileText,
  LayoutDashboard,
  Mail,
  Menu,
  Pencil,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  UsersRound,
  X,
  type LucideIcon,
} from 'lucide-react';
import './PulseCrmPrototype.css';

type CrmPage =
  | 'Overview'
  | 'Leads'
  | 'Pipeline'
  | 'Accounts'
  | 'Contacts'
  | 'Activities'
  | 'Quotes'
  | 'Analytics'
  | 'Team'
  | 'Settings';
type RecordType = 'lead' | 'deal' | 'account' | 'contact' | 'activity' | 'quote' | 'team';
type CrmRecord = {
  id: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  source?: string;
  status?: string;
  score?: number | string;
  owner?: string;
  followUp?: string;
  stage?: string;
  value?: number | string;
  probability?: number | string;
  close?: string;
  industry?: string;
  size?: string;
  revenue?: number | string;
  title?: string;
  kind?: string;
  related?: string;
  due?: string;
  priority?: string;
  number?: string;
  customer?: string;
  created?: string;
  expiry?: string;
  discount?: number | string;
  tax?: number | string;
  role?: string;
};
type CrmData = Record<RecordType, CrmRecord[]>;
type Field = { key: string; label: string; type?: string; options?: string[] };
type NavItem = { label: CrmPage; icon: LucideIcon };

const STAGES = ['New Lead', 'Discovery', 'Demo Booked', 'Proposal', 'Negotiation', 'Won', 'Lost'];
const SOURCES = ['Website', 'Referral', 'LinkedIn', 'Outbound', 'Event', 'Partner'];
const NAV: NavItem[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Leads', icon: UsersRound },
  { label: 'Pipeline', icon: ChartNoAxesCombined },
  { label: 'Accounts', icon: Building2 },
  { label: 'Contacts', icon: Contact },
  { label: 'Activities', icon: CalendarCheck },
  { label: 'Quotes', icon: FileText },
  { label: 'Analytics', icon: ChartNoAxesCombined },
  { label: 'Team', icon: Users },
  { label: 'Settings', icon: Settings },
];
const FIELDS: Record<RecordType, Field[]> = {
  lead: [
    { key: 'name', label: 'Full name' },
    { key: 'company', label: 'Company' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'source', label: 'Lead source', options: SOURCES },
    { key: 'status', label: 'Status', options: ['New', 'Contacted', 'Qualified', 'Unqualified', 'Converted'] },
    { key: 'score', label: 'Lead score', type: 'number' },
    { key: 'owner', label: 'Owner' },
    { key: 'followUp', label: 'Follow-up date', type: 'date' },
  ],
  deal: [
    { key: 'name', label: 'Deal name' },
    { key: 'company', label: 'Company' },
    { key: 'value', label: 'Deal value ($)', type: 'number' },
    { key: 'stage', label: 'Stage', options: STAGES },
    { key: 'probability', label: 'Probability (%)', type: 'number' },
    { key: 'owner', label: 'Owner' },
    { key: 'close', label: 'Expected close', type: 'date' },
  ],
  account: [
    { key: 'name', label: 'Account name' },
    { key: 'industry', label: 'Industry' },
    { key: 'size', label: 'Company size' },
    { key: 'revenue', label: 'Annual revenue ($)', type: 'number' },
    { key: 'owner', label: 'Account owner' },
  ],
  contact: [
    { key: 'name', label: 'Full name' },
    { key: 'title', label: 'Job title' },
    { key: 'company', label: 'Company' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phone', label: 'Phone', type: 'tel' },
  ],
  activity: [
    { key: 'title', label: 'Activity title' },
    { key: 'kind', label: 'Activity type', options: ['Call', 'Meeting', 'Email', 'Task'] },
    { key: 'related', label: 'Related account / contact' },
    { key: 'owner', label: 'Assigned to' },
    { key: 'due', label: 'Due date', type: 'date' },
    { key: 'priority', label: 'Priority', options: ['High', 'Medium', 'Low'] },
    { key: 'status', label: 'Status', options: ['Pending', 'Done'] },
  ],
  quote: [
    { key: 'customer', label: 'Customer' },
    { key: 'value', label: 'Quote amount ($)', type: 'number' },
    { key: 'expiry', label: 'Expiry date', type: 'date' },
    { key: 'discount', label: 'Discount (%)', type: 'number' },
    { key: 'tax', label: 'Tax (%)', type: 'number' },
    { key: 'status', label: 'Status', options: ['Draft', 'Sent', 'Accepted', 'Rejected'] },
  ],
  team: [
    { key: 'name', label: 'Full name' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'role', label: 'Role', options: ['Organization Admin', 'Sales Manager', 'Sales Representative', 'Viewer'] },
  ],
};

function dateOffset(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function makeInitialData(): CrmData {
  return {
    lead: [
      { id: 'lead-1', name: 'Sophia Bennett', company: 'Northstar Labs', email: 'sophia@northstarlabs.example', source: 'Website', status: 'Qualified', score: 88, owner: 'Riya Sen', followUp: dateOffset(2) },
      { id: 'lead-2', name: 'Marcus Chen', company: 'Atlas Digital', email: 'marcus@atlasdigital.example', source: 'Referral', status: 'Contacted', score: 74, owner: 'Arjun Nair', followUp: dateOffset(4) },
      { id: 'lead-3', name: 'Priya Shah', company: 'Vertex Studio', email: 'priya@vertexstudio.example', source: 'LinkedIn', status: 'Converted', score: 96, owner: 'Kiran Patel', followUp: dateOffset(6) },
    ],
    deal: [
      { id: 'deal-1', name: 'Platform rollout', company: 'Northstar Labs', value: 48500, stage: 'Proposal', probability: 70, owner: 'Riya Sen', close: dateOffset(24) },
      { id: 'deal-2', name: 'Growth partnership', company: 'Atlas Digital', value: 32000, stage: 'Discovery', probability: 35, owner: 'Arjun Nair', close: dateOffset(35) },
      { id: 'deal-3', name: 'Annual expansion', company: 'Vertex Studio', value: 76500, stage: 'Won', probability: 100, owner: 'Kiran Patel', close: dateOffset(-8) },
    ],
    account: [
      { id: 'account-1', name: 'Northstar Labs', industry: 'Technology', size: '51–200', revenue: 2100000, owner: 'Riya Sen' },
      { id: 'account-2', name: 'Atlas Digital', industry: 'Professional Services', size: '11–50', revenue: 840000, owner: 'Arjun Nair' },
      { id: 'account-3', name: 'Vertex Studio', industry: 'Design', size: '11–50', revenue: 1260000, owner: 'Kiran Patel' },
    ],
    contact: [
      { id: 'contact-1', name: 'Sophia Bennett', title: 'VP Operations', company: 'Northstar Labs', email: 'sophia@northstarlabs.example', phone: '+1 (555) 010-2040' },
      { id: 'contact-2', name: 'Marcus Chen', title: 'Founder', company: 'Atlas Digital', email: 'marcus@atlasdigital.example', phone: '+1 (555) 010-3821' },
      { id: 'contact-3', name: 'Priya Shah', title: 'Managing Director', company: 'Vertex Studio', email: 'priya@vertexstudio.example', phone: '+1 (555) 010-6751' },
    ],
    activity: [
      { id: 'activity-1', title: 'Discovery call with Marcus', kind: 'Call', related: 'Atlas Digital', owner: 'Arjun Nair', due: dateOffset(2), priority: 'High', status: 'Pending' },
      { id: 'activity-2', title: 'Send Northstar proposal', kind: 'Task', related: 'Northstar Labs', owner: 'Riya Sen', due: dateOffset(1), priority: 'High', status: 'Pending' },
      { id: 'activity-3', title: 'Vertex onboarding review', kind: 'Meeting', related: 'Vertex Studio', owner: 'Kiran Patel', due: dateOffset(-2), priority: 'Medium', status: 'Done' },
    ],
    quote: [
      { id: 'quote-1', number: 'Q-1024', customer: 'Northstar Labs', created: dateOffset(-5), expiry: dateOffset(25), status: 'Draft', discount: 5, tax: 8, value: 48500 },
    ],
    team: [
      { id: 'team-1', name: 'Riya Sen', email: 'riya@wevaxio.example', role: 'Sales Manager' },
      { id: 'team-2', name: 'Arjun Nair', email: 'arjun@wevaxio.example', role: 'Sales Representative' },
      { id: 'team-3', name: 'Kiran Patel', email: 'kiran@wevaxio.example', role: 'Sales Representative' },
    ],
  };
}

const money = (value: unknown) =>
  `$${Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
const displayName = (record: CrmRecord) =>
  record.name || record.title || record.customer || record.number || 'Untitled record';
const initials = (value = '') =>
  value.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
const emptyRecord = (record: CrmRecord) =>
  Object.fromEntries(Object.entries(record).map(([key, value]) => [key, String(value ?? '')]));

function LineChart() {
  const values = [18, 27, 24, 37, 32, 46, 51, 45, 60, 67, 63, 78];
  const points = values.map((value, index) => `${35 + index * 44},${195 - value * 1.8}`).join(' ');
  return (
    <svg className="crm-chart" viewBox="0 0 545 220" role="img" aria-label="Monthly revenue rising over the year">
      <defs>
        <linearGradient id="crm-chart-area" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#9b6bff" stopOpacity=".32" />
          <stop offset="1" stopColor="#9b6bff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[30, 75, 120, 165].map((y) => <line key={y} x1="35" x2="530" y1={y} y2={y} className="crm-chart-grid" />)}
      <polygon points={`35,195 ${points} 519,195`} fill="url(#crm-chart-area)" />
      <polyline points={points} className="crm-chart-line" />
      {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((month, index) => (
        <text key={month} x={35 + index * 88} y="215" className="crm-chart-label">{month}</text>
      ))}
    </svg>
  );
}

export function PulseCrmPrototype() {
  const [records, setRecords] = useState<CrmData>(makeInitialData);
  const [page, setPage] = useState<CrmPage>('Overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [leadSource, setLeadSource] = useState('All sources');
  const [leadStatus, setLeadStatus] = useState('All statuses');
  const [modalType, setModalType] = useState<RecordType | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<{ type: RecordType; id: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ type: RecordType; id: string } | null>(null);
  const [activeQuote, setActiveQuote] = useState<CrmRecord | null>(null);
  const [toast, setToast] = useState('');
  const [activityView, setActivityView] = useState<'List' | 'Calendar'>('List');
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [dateFilter, setDateFilter] = useState('This year');
  const [reminders, setReminders] = useState(true);
  const [compact, setCompact] = useState(false);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3500);
  };
  const deals = records.deal;
  const leads = records.lead;
  const openPipeline = deals.filter((deal) => !['Won', 'Lost'].includes(deal.stage || ''));
  const pipelineValue = openPipeline.reduce((sum, deal) => sum + Number(deal.value || 0), 0);
  const wonRevenue = deals.filter((deal) => deal.stage === 'Won').reduce((sum, deal) => sum + Number(deal.value || 0), 0);
  const selectedRecord = selected ? records[selected.type].find((record) => record.id === selected.id) : null;
  const query = search.trim().toLowerCase();
  const filteredLeads = leads.filter((lead) =>
    `${lead.name} ${lead.company} ${lead.email}`.toLowerCase().includes(query)
    && (leadSource === 'All sources' || lead.source === leadSource)
    && (leadStatus === 'All statuses' || lead.status === leadStatus)
  );
  const filteredDeals = deals.filter((deal) =>
    `${deal.name} ${deal.company} ${deal.owner}`.toLowerCase().includes(query)
  );
  const filteredActivities = records.activity.filter((activity) =>
    `${activity.title} ${activity.related} ${activity.owner}`.toLowerCase().includes(query)
  );
  const filteredQuotes = records.quote.filter((quote) =>
    `${quote.number} ${quote.customer} ${quote.status}`.toLowerCase().includes(query)
  );
  const filteredTeam = records.team.filter((member) =>
    `${member.name} ${member.email} ${member.role}`.toLowerCase().includes(query)
  );

  const navigate = (nextPage: CrmPage) => {
    setPage(nextPage);
    setSearch('');
    setSelected(null);
    setMobileNavOpen(false);
  };

  const openForm = (type: RecordType, record?: CrmRecord) => {
    setModalType(type);
    setEditingId(record?.id || null);
    setForm(record ? emptyRecord(record) : {});
    setSelected(null);
  };

  const saveRecord = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!modalType) return;
    const now = new Date().toISOString().slice(0, 10);
    const numericFields = ['score', 'value', 'probability', 'revenue', 'discount', 'tax'];
    const values: CrmRecord = { ...form, id: editingId || `${modalType}-${Date.now()}` };
    numericFields.forEach((key) => {
      if (form[key] !== undefined && form[key] !== '') Object.assign(values, { [key]: Number(form[key]) });
    });
    if (modalType === 'quote') {
      values.number = editingId ? form.number : `Q-${Date.now().toString().slice(-4)}`;
      values.created = form.created || now;
      values.value = Number(form.value || 0);
    }
    setRecords((current) => ({
      ...current,
      [modalType]: editingId
        ? current[modalType].map((record) => record.id === editingId ? { ...record, ...values } : record)
        : [values, ...current[modalType]],
    }));
    setModalType(null);
    notify(editingId ? 'Changes saved.' : 'Sample record added for this session.');
  };

  const updateRecord = (type: RecordType, id: string, patch: Partial<CrmRecord>) => {
    setRecords((current) => ({
      ...current,
      [type]: current[type].map((record) => record.id === id ? { ...record, ...patch } : record),
    }));
  };

  const removeRecord = () => {
    if (!deleteTarget) return;
    setRecords((current) => ({
      ...current,
      [deleteTarget.type]: current[deleteTarget.type].filter((record) => record.id !== deleteTarget.id),
    }));
    setDeleteTarget(null);
    setSelected(null);
    setActiveQuote(null);
    notify('Sample record removed for this session.');
  };

  const addButton = (type: RecordType, label: string) => (
    <button type="button" className="crm-button crm-button-primary" onClick={() => openForm(type)}>
      <Plus size={15} /> {label}
    </button>
  );

  const openRecord = (type: RecordType, id: string) => setSelected({ type, id });
  const activityIcon = (kind = '') => {
    if (kind === 'Call') return <Phone size={15} />;
    if (kind === 'Email') return <Mail size={15} />;
    if (kind === 'Meeting') return <CalendarDays size={15} />;
    return <Check size={15} />;
  };

  const renderOverview = () => {
    const upcoming = records.activity.filter((activity) => activity.status !== 'Done')
      .sort((a, b) => String(a.due).localeCompare(String(b.due))).slice(0, 4);
    return (
      <>
        <div className="crm-welcome">
          <div>
            <div className="crm-eyebrow">Workspace overview</div>
            <h1>Good morning, Alex <span aria-hidden="true">👋</span></h1>
            <p>Here&apos;s what&apos;s happening across your sales workspace today.</p>
            <span className="crm-sample-chip">SAMPLE DATA</span>
          </div>
          <img
            src="/prototypes/pulse-crm-preview.svg"
            alt="Screenshot preview of the WEVAXIO Pulse CRM dashboard"
            className="crm-preview-image"
          />
        </div>
        <div className="crm-metrics">
          {[
            ['Total leads', leads.length, '+12.8%'],
            ['Active deals', openPipeline.length, '+8.2%'],
            ['Pipeline value', money(pipelineValue), '+18.4%'],
            ['Won revenue', money(wonRevenue), '+23.1%'],
          ].map(([label, value, delta]) => (
            <article className="crm-panel crm-metric" key={String(label)}>
              <span>{label}</span>
              <strong>{value}</strong>
              <small>↗ {delta} <span>vs. last period</span></small>
            </article>
          ))}
        </div>
        <div className="crm-grid-main">
          <section className="crm-panel">
            <div className="crm-panel-heading"><div><h2>Monthly revenue</h2><p>Revenue performance over time</p></div><span className="crm-tag">2025 overview</span></div>
            <div className="crm-panel-body"><LineChart /><div className="crm-chart-legend"><span>● Revenue</span><strong>↗ 18.6% growth</strong></div></div>
          </section>
          <section className="crm-panel">
            <div className="crm-panel-heading"><div><h2>Lead acquisition</h2><p>New leads this week</p></div></div>
            <div className="crm-bars">{[38, 54, 43, 68, 61, 75, 59].map((height, index) => (
              <div className="crm-bar-col" key={index}><span className="crm-bar" style={{ height: `${height}%` }} /><small>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</small></div>
            ))}</div>
            <div className="crm-conversion"><span>Lead conversion</span><strong>{leads.length ? Math.round(leads.filter((lead) => lead.status === 'Converted').length / leads.length * 100) : 0}%</strong></div>
          </section>
        </div>
        <div className="crm-grid-main crm-section-gap">
          <section className="crm-panel">
            <div className="crm-panel-heading"><h2>Recent activities</h2><button className="crm-text-button" onClick={() => navigate('Activities')}>View all <ArrowUpRight size={14} /></button></div>
            <div className="crm-activity-list">{records.activity.slice(0, 4).map((activity) => (
              <button type="button" className="crm-activity-row" key={activity.id} onClick={() => openRecord('activity', activity.id)}>
                <span className="crm-activity-icon">{activityIcon(activity.kind)}</span>
                <span><strong>{activity.title}</strong><small>{activity.related} · {activity.owner}</small></span>
                <time>{activity.due}</time>
              </button>
            ))}</div>
          </section>
          <section className="crm-panel">
            <div className="crm-panel-heading"><h2>Upcoming follow-ups</h2><CalendarDays size={17} /></div>
            <div className="crm-activity-list">{upcoming.map((activity) => (
              <button type="button" className="crm-activity-row" key={activity.id} onClick={() => openRecord('activity', activity.id)}>
                <span className="crm-activity-icon">{activityIcon(activity.kind)}</span>
                <span><strong>{activity.title}</strong><small>{activity.related} · {activity.owner}</small></span>
                <time>{activity.due}</time>
              </button>
            ))}</div>
          </section>
        </div>
      </>
    );
  };

  const renderLeads = () => (
    <>
      <PageHeader eyebrow="Sales workspace" title="Leads" subtitle={`${leads.length} leads in your workspace · qualify and move opportunities forward.`} action={addButton('lead', 'Add new lead')} />
      <div className="crm-toolbar">
        <label className="crm-field-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, company, email..." /></label>
        <select aria-label="Filter leads by source" value={leadSource} onChange={(event) => setLeadSource(event.target.value)}><option>All sources</option>{SOURCES.map((source) => <option key={source}>{source}</option>)}</select>
        <select aria-label="Filter leads by status" value={leadStatus} onChange={(event) => setLeadStatus(event.target.value)}>{['All statuses', 'New', 'Contacted', 'Qualified', 'Unqualified', 'Converted'].map((status) => <option key={status}>{status}</option>)}</select>
        <span className="crm-result-count">{filteredLeads.length} results</span>
      </div>
      <div className="crm-panel crm-table-wrap"><table className="crm-table"><thead><tr><th>Lead</th><th>Status</th><th>Source</th><th>Score</th><th>Owner</th><th>Follow-up</th><th>Actions</th></tr></thead>
        <tbody>{filteredLeads.map((lead) => <tr key={lead.id}>
          <td><button className="crm-person-button" onClick={() => openRecord('lead', lead.id)}><span className="crm-avatar">{initials(lead.name)}</span><span>{lead.name}<small>{lead.company} · {lead.email}</small></span></button></td>
          <td><StatusTag value={lead.status} /></td><td>{lead.source}</td><td><strong className="crm-accent">{lead.score}</strong> / 100</td><td>{lead.owner}</td><td>{lead.followUp}</td>
          <td><RowActions onEdit={() => openForm('lead', lead)} onDelete={() => setDeleteTarget({ type: 'lead', id: lead.id })} /></td>
        </tr>)}</tbody></table>
        {!filteredLeads.length && <EmptyState text="No leads match your search or filters." />}
      </div>
    </>
  );

  const renderPipeline = () => (
    <>
      <PageHeader eyebrow="Opportunity management" title="Deal pipeline" subtitle="Move opportunities between stages to keep your forecast current." action={<><span className="crm-tag">{money(pipelineValue)} open pipeline</span>{addButton('deal', 'New deal')}</>} />
      <label className="crm-field-search crm-pipeline-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search deals..." /></label>
      <div className="crm-kanban">{STAGES.map((stage, index) => {
        const group = filteredDeals.filter((deal) => deal.stage === stage);
        return (
          <section
            className="crm-kanban-column"
            key={stage}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              const dealId = event.dataTransfer.getData('text/plain');
              if (dealId) updateRecord('deal', dealId, { stage });
            }}
          >
            <div className="crm-kanban-heading"><strong><i className={`crm-stage-dot crm-stage-${index}`} />{stage}</strong><span>{group.length}</span></div>
            <div className="crm-kanban-total">{money(group.reduce((sum, deal) => sum + Number(deal.value || 0), 0))}</div>
            {group.map((deal) => <article className="crm-deal-card" key={deal.id} draggable onDragStart={(event) => event.dataTransfer.setData('text/plain', deal.id)} onClick={() => openRecord('deal', deal.id)}>
              <span className="crm-tag">{deal.company}</span><h3>{deal.name}</h3><strong>{money(deal.value)}</strong>
              <div className="crm-deal-meta"><span><Clock3 size={12} /> {deal.close}</span><span>{deal.owner}</span></div>
              <div className="crm-progress"><span style={{ width: `${Math.min(100, Number(deal.probability || 0))}%` }} /></div>
            </article>)}
            {!group.length && <div className="crm-drop-hint">Drop a deal here</div>}
          </section>
        );
      })}</div>
    </>
  );

  const renderDirectory = (type: 'account' | 'contact') => {
    const rows = records[type].filter((record) =>
      `${record.name} ${record.industry} ${record.company} ${record.email}`.toLowerCase().includes(query)
    );
    const isAccount = type === 'account';
    const title = isAccount ? 'Accounts' : 'Contacts';
    return (
      <>
        <PageHeader eyebrow="Customer relationships" title={title} subtitle={isAccount ? 'Manage organizations and the opportunities tied to them.' : 'People and conversations across your customer network.'} action={addButton(type, `Add ${isAccount ? 'account' : 'contact'}`)} />
        <label className="crm-field-search crm-directory-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}...`} /></label>
        <div className="crm-directory-grid">{rows.map((record) => <button className="crm-panel crm-directory-card" key={record.id} onClick={() => openRecord(type, record.id)}>
          <span className="crm-directory-top"><span className="crm-avatar">{initials(record.name)}</span><ArrowUpRight size={16} /></span>
          <strong>{record.name}</strong><small>{isAccount ? `${record.industry} · ${record.size} employees` : `${record.title} · ${record.company}`}</small>
          <span className="crm-directory-detail"><span>{isAccount ? 'Annual revenue' : 'Email'}</span><b>{isAccount ? money(record.revenue) : record.email}</b></span>
          <span className="crm-directory-detail"><span>{isAccount ? 'Account owner' : 'Phone'}</span><b>{isAccount ? record.owner : record.phone}</b></span>
        </button>)}</div>
        {!rows.length && <EmptyState text={`No ${title.toLowerCase()} found.`} />}
      </>
    );
  };

  const renderActivities = () => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return (
      <>
        <PageHeader eyebrow="Stay on top of every touchpoint" title="Activities" subtitle="Plan follow-ups, meetings, calls and reminders." action={<>{<div className="crm-view-toggle"><button className={activityView === 'List' ? 'active' : ''} onClick={() => setActivityView('List')}>List</button><button className={activityView === 'Calendar' ? 'active' : ''} onClick={() => setActivityView('Calendar')}>Calendar</button></div>}{addButton('activity', 'New activity')}</>} />
        {activityView === 'List' ? (
          <div className="crm-panel crm-table-wrap"><table className="crm-table"><thead><tr><th>Activity</th><th>Type</th><th>Related to</th><th>Assigned to</th><th>Due date</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{filteredActivities.map((activity) => <tr key={activity.id}><td><button className="crm-link" onClick={() => openRecord('activity', activity.id)}>{activity.title}</button></td><td>{activity.kind}</td><td>{activity.related}</td><td>{activity.owner}</td><td>{activity.due}</td><td><StatusTag value={activity.priority} /></td><td><StatusTag value={activity.status} /></td>
              <td><div className="crm-row-actions"><button title={activity.status === 'Done' ? 'Mark pending' : 'Mark done'} aria-label={`${activity.status === 'Done' ? 'Mark pending' : 'Mark done'}: ${activity.title}`} onClick={() => updateRecord('activity', activity.id, { status: activity.status === 'Done' ? 'Pending' : 'Done' })}><Check size={15} /></button><RowActions onEdit={() => openForm('activity', activity)} onDelete={() => setDeleteTarget({ type: 'activity', id: activity.id })} /></div></td>
            </tr>)}</tbody></table>
          </div>
        ) : (
          <div className="crm-panel crm-calendar">
            <div className="crm-calendar-heading"><button aria-label="Previous month" onClick={() => setCalendarDate(new Date(year, month - 1, 1))}><ChevronLeft size={17} /></button><strong>{calendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong><button aria-label="Next month" onClick={() => setCalendarDate(new Date(year, month + 1, 1))}><ChevronRight size={17} /></button></div>
            <div className="crm-calendar-grid">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span className="crm-calendar-day" key={day}>{day}</span>)}
              {Array.from({ length: Math.ceil((firstDay + daysInMonth) / 7) * 7 }, (_, index) => {
                const day = index - firstDay + 1;
                const date = day > 0 && day <= daysInMonth ? new Date(year, month, day).toISOString().slice(0, 10) : '';
                const dayActivities = filteredActivities.filter((activity) => activity.due === date);
                return <div className="crm-calendar-cell" key={index}><span>{date ? day : ''}</span>{dayActivities.map((activity) => <button key={activity.id} onClick={() => openRecord('activity', activity.id)}>{activity.title}</button>)}</div>;
              })}
            </div>
          </div>
        )}
      </>
    );
  };

  const quoteTotal = (quote: CrmRecord) => Number(quote.value || 0) * (1 - Number(quote.discount || 0) / 100) * (1 + Number(quote.tax || 0) / 100);
  const renderQuotes = () => (
    <>
      <PageHeader eyebrow="Sales documents" title="Quotes & proposals" subtitle="Build clear, itemized quotations for your opportunities." action={addButton('quote', 'Create quote')} />
      <label className="crm-field-search crm-directory-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search quotes..." /></label>
      <div className="crm-panel crm-table-wrap"><table className="crm-table"><thead><tr><th>Quote</th><th>Customer</th><th>Amount</th><th>Created</th><th>Expires</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{filteredQuotes.map((quote) => <tr key={quote.id}><td><button className="crm-link" onClick={() => setActiveQuote(quote)}>{quote.number}</button></td><td>{quote.customer}</td><td><strong>{money(quoteTotal(quote))}</strong></td><td>{quote.created}</td><td>{quote.expiry}</td><td><StatusTag value={quote.status} /></td><td><RowActions onEdit={() => openForm('quote', quote)} onDelete={() => setDeleteTarget({ type: 'quote', id: quote.id })} /></td></tr>)}</tbody></table>
        {!filteredQuotes.length && <EmptyState text="No quotes match your search." />}
      </div>
    </>
  );

  const copyAnalyticsSummary = async () => {
    const summary = [
      `WEVAXIO Pulse CRM — ${dateFilter}`,
      `Leads: ${leads.length}`,
      `Active deals: ${openPipeline.length}`,
      `Pipeline: ${money(pipelineValue)}`,
      `Won revenue: ${money(wonRevenue)}`,
    ].join('\n');
    if (!navigator.clipboard?.writeText) {
      notify('Clipboard access is unavailable in this browser.');
      return;
    }
    try {
      await navigator.clipboard.writeText(summary);
      notify('Analytics summary copied.');
    } catch {
      notify('Could not copy the analytics summary.');
    }
  };

  const renderAnalytics = () => (
    <>
      <PageHeader eyebrow="Revenue intelligence" title="Analytics" subtitle="Measure performance and spot the opportunities behind your numbers." action={<select aria-label="Analytics date range" value={dateFilter} onChange={(event) => setDateFilter(event.target.value)}>{['This month', 'This quarter', 'This year', 'All time'].map((value) => <option key={value}>{value}</option>)}</select>} />
      <div className="crm-metrics">{[
        ['Revenue overview', money(wonRevenue)],
        ['Forecast revenue', money(Math.round(openPipeline.reduce((sum, deal) => sum + Number(deal.value || 0) * Number(deal.probability || 0) / 100, 0)))],
        ['Win / loss ratio', `${deals.filter((deal) => deal.stage === 'Won').length} / ${deals.filter((deal) => deal.stage === 'Lost').length}`],
        ['Lead conversion', `${leads.length ? Math.round(leads.filter((lead) => lead.status === 'Converted').length / leads.length * 100) : 0}%`],
      ].map(([label, value]) => <article className="crm-panel crm-metric" key={label}><span>{label}</span><strong>{value}</strong><small>Sample reporting · {dateFilter.toLowerCase()}</small></article>)}</div>
      <div className="crm-grid-main crm-section-gap"><section className="crm-panel"><div className="crm-panel-heading"><h2>Monthly performance</h2><span className="crm-tag">{dateFilter}</span></div><div className="crm-panel-body"><LineChart /></div></section>
        <section className="crm-panel"><div className="crm-panel-heading"><h2>Lead sources</h2></div><div className="crm-panel-body">{SOURCES.map((source) => { const count = leads.filter((lead) => lead.source === source).length; return <div className="crm-source-row" key={source}><span>{source}</span><b>{count} leads</b><div className="crm-progress"><span style={{ width: `${Math.max(3, count / Math.max(1, leads.length) * 100)}%` }} /></div></div>; })}</div></section>
      </div>
      <div className="crm-panel crm-export-row"><div><h2>Share a workspace snapshot</h2><p>Copy key sample metrics for the selected date range.</p></div><button className="crm-button" onClick={() => void copyAnalyticsSummary()}>Copy summary <ArrowUpRight size={15} /></button></div>
    </>
  );

  const renderTeam = () => (
    <>
      <PageHeader eyebrow="People & access" title="Team" subtitle="Manage your sales team and review workspace permissions." action={addButton('team', 'Add team member')} />
      <label className="crm-field-search crm-directory-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search team..." /></label>
      <div className="crm-directory-grid">{filteredTeam.map((member) => <article className="crm-panel crm-team-card" key={member.id}>
        <div className="crm-directory-top"><span className="crm-avatar">{initials(member.name)}</span><button aria-label={`Edit ${member.name}`} onClick={() => openForm('team', member)}><Pencil size={15} /></button></div>
        <strong>{member.name}</strong><small>{member.email}</small><StatusTag value={member.role} />
        <button className="crm-link" onClick={() => openRecord('team', member.id)}>View member <ArrowUpRight size={13} /></button>
      </article>)}</div>
      <section className="crm-panel crm-permissions"><div className="crm-panel-heading"><div><h2>Role permissions</h2><p>Illustrative access model for this prototype</p></div><ShieldCheck size={18} /></div>
        <div className="crm-permission-grid">{['Permission', 'Org Admin', 'Sales Manager', 'Sales Rep', 'Viewer'].map((value) => <strong key={value}>{value}</strong>)}
          {[
            ['View records', true, true, true, true],
            ['Create leads & deals', true, true, true, false],
            ['Edit team records', true, true, false, false],
            ['Manage roles', true, false, false, false],
            ['View analytics', true, true, true, true],
          ].flatMap((row) => row.map((value, index) => <span key={`${row[0]}-${index}`}>{index === 0 ? value : value ? <Check size={15} /> : '—'}</span>))}
        </div>
      </section>
    </>
  );

  const renderSettings = () => (
    <>
      <PageHeader eyebrow="Workspace controls" title="Settings" subtitle="Adjust how your CRM workspace looks and behaves." />
      <div className="crm-settings-grid">
        <section className="crm-panel crm-settings-card"><div className="crm-panel-heading"><div><h2>Workspace details</h2><p>Profile and interface preferences</p></div><Settings size={17} /></div>
          <label>Workspace name<input value="WEVAXIO Workspace" readOnly /></label><label>Workspace URL<input value="app.wevaxio.example/pulse" readOnly /></label>
          <label className="crm-setting-toggle"><span><strong>Follow-up reminders</strong><small>Show upcoming sales activities</small></span><input type="checkbox" checked={reminders} onChange={(event) => setReminders(event.target.checked)} /></label>
          <label className="crm-setting-toggle"><span><strong>Compact layout</strong><small>Reduce spacing in data tables</small></span><input type="checkbox" checked={compact} onChange={(event) => setCompact(event.target.checked)} /></label>
          <p className="crm-settings-note">Settings in this prototype are stored for the current browser session only.</p>
        </section>
        <section className="crm-panel crm-settings-card"><div className="crm-panel-heading"><div><h2>Sample workspace data</h2><p>Reset your local prototype changes</p></div><ShieldCheck size={17} /></div>
          <p>All records are illustrative and remain in this browser session. Resetting restores the original CRM sample data.</p>
          <button className="crm-button" onClick={() => { setRecords(makeInitialData()); setSearch(''); notify('Sample workspace restored.'); }}>Reset sample data</button>
        </section>
      </div>
    </>
  );

  const renderPage = () => {
    switch (page) {
      case 'Overview': return renderOverview();
      case 'Leads': return renderLeads();
      case 'Pipeline': return renderPipeline();
      case 'Accounts': return renderDirectory('account');
      case 'Contacts': return renderDirectory('contact');
      case 'Activities': return renderActivities();
      case 'Quotes': return renderQuotes();
      case 'Analytics': return renderAnalytics();
      case 'Team': return renderTeam();
      case 'Settings': return renderSettings();
    }
  };

  const titleField = modalType ? FIELDS[modalType][0].key : 'name';
  return (
    <div className={`pulse-crm${collapsed ? ' is-collapsed' : ''}${compact ? ' is-compact' : ''}`}>
      <aside className={`crm-sidebar${mobileNavOpen ? ' is-open' : ''}`}>
        <div className="crm-brand"><span className="crm-logo">W</span><span>WEVAXIO<small>PULSE CRM</small></span><button className="crm-mobile-close" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)}><X size={17} /></button></div>
        <button className="crm-workspace"><span className="crm-workspace-mark">W</span><span>WEVAXIO Workspace<small>Sales workspace</small></span><ChevronDown size={14} /></button>
        <div className="crm-nav-label">WORKSPACE</div>
        <nav aria-label="CRM workspace navigation">{NAV.map(({ label, icon: Icon }) => (
          <button type="button" key={label} className={`crm-nav-item${page === label ? ' active' : ''}`} onClick={() => navigate(label)}><Icon size={17} /><span>{label}</span>{label === 'Activities' && reminders && <i className="crm-nav-dot" />}</button>
        ))}</nav>
        <div className="crm-sidebar-bottom"><span className="crm-avatar">RS</span><span><strong>Riya Sen</strong><small>Sales Manager</small></span><ChevronDown size={14} /></div>
      </aside>
      {mobileNavOpen && <button className="crm-nav-backdrop" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}
      <div className="crm-main">
        <header className="crm-topbar">
          <div className="crm-topbar-start"><button className="crm-menu-button" aria-label="Toggle navigation" onClick={() => { if (window.matchMedia('(max-width: 760px)').matches) setMobileNavOpen(true); else setCollapsed((value) => !value); }}><Menu size={18} /></button><span className="crm-breadcrumb">Workspace <span>/</span> {page}</span></div>
          <div className="crm-topbar-actions">          <label className="crm-global-search"><Search size={15} /><input aria-label="Search current section" placeholder="Search..." value={search} onChange={(event) => { setSearch(event.target.value); if (event.target.value && page === 'Overview') setPage('Leads'); }} /></label><button aria-label="Notifications" className="crm-icon-button" onClick={() => navigate('Activities')}><Bell size={17} /><i /></button><span className="crm-top-avatar">RS</span></div>
        </header>
        <main className="crm-content" key={page}>
          {renderPage()}
          <div className="crm-footer-note"><span>WEVAXIO PULSE CRM</span><span>Concept prototype · Sample data</span></div>
        </main>
      </div>

      {modalType && <div className="crm-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalType(null); }}>
        <form className="crm-modal" onSubmit={saveRecord} role="dialog" aria-modal="true" aria-labelledby="crm-form-title">
          <div className="crm-modal-heading"><div><h2 id="crm-form-title">{editingId ? 'Edit' : 'Create'} {modalType}</h2><p>Changes apply to this sample session only.</p></div><button type="button" aria-label="Close form" onClick={() => setModalType(null)}><X size={17} /></button></div>
          <div className="crm-form-grid">{FIELDS[modalType].map((field) => <label key={field.key} className={field.key === titleField ? 'crm-required' : ''}>{field.label}
            {field.options ? <select required={field.key === titleField} value={form[field.key] || ''} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}><option value="">Select…</option>{field.options.map((option) => <option key={option}>{option}</option>)}</select>
              : <input required={field.key === titleField} type={field.type || 'text'} min={field.type === 'number' ? '0' : undefined} value={form[field.key] || ''} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} />}
          </label>)}</div>
          <div className="crm-modal-actions"><button type="button" className="crm-button" onClick={() => setModalType(null)}>Cancel</button><button type="submit" className="crm-button crm-button-primary">{editingId ? 'Save changes' : 'Create record'}</button></div>
        </form>
      </div>}

      {selectedRecord && selected && <div className="crm-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <section className="crm-modal crm-detail-modal" role="dialog" aria-modal="true" aria-labelledby="crm-detail-title">
          <div className="crm-modal-heading"><div><span className="crm-eyebrow">{selected.type} details</span><h2 id="crm-detail-title">{displayName(selectedRecord)}</h2></div><button aria-label="Close details" onClick={() => setSelected(null)}><X size={17} /></button></div>
          <div className="crm-detail-fields">{Object.entries(selectedRecord).filter(([key]) => key !== 'id').map(([key, value]) => <div key={key}><span>{key.replace(/[A-Z]/g, (letter) => ` ${letter}`).replace(/^./, (letter) => letter.toUpperCase())}</span><strong>{key === 'value' || key === 'revenue' ? money(value) : String(value || '—')}</strong></div>)}</div>
          <div className="crm-modal-actions"><button className="crm-button crm-button-danger" onClick={() => setDeleteTarget(selected)}><Trash2 size={14} /> Delete</button><button className="crm-button" onClick={() => openForm(selected.type, selectedRecord)}><Pencil size={14} /> Edit record</button></div>
        </section>
      </div>}

      {deleteTarget && <div className="crm-overlay"><section className="crm-modal crm-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="crm-delete-title"><div className="crm-modal-heading"><div><h2 id="crm-delete-title">Delete this record?</h2><p>This only removes the sample from this session.</p></div><button aria-label="Cancel delete" onClick={() => setDeleteTarget(null)}><X size={17} /></button></div><div className="crm-modal-actions"><button className="crm-button" onClick={() => setDeleteTarget(null)}>Cancel</button><button className="crm-button crm-button-danger" onClick={removeRecord}>Delete record</button></div></section></div>}

      {activeQuote && <div className="crm-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveQuote(null); }}><section className="crm-modal crm-quote-preview" role="dialog" aria-modal="true" aria-labelledby="crm-quote-title"><div className="crm-modal-heading"><div><span className="crm-eyebrow">Quotation preview</span><h2 id="crm-quote-title">{activeQuote.number}</h2></div><button aria-label="Close quote preview" onClick={() => setActiveQuote(null)}><X size={17} /></button></div><div className="crm-quote-paper"><div><strong>WEVAXIO</strong><span>PRODUCT &amp; ENGINEERING</span></div><h3>Quotation</h3><p>Prepared for <strong>{activeQuote.customer}</strong></p><div className="crm-quote-line"><span>Services &amp; implementation</span><strong>{money(activeQuote.value)}</strong></div><div className="crm-quote-line"><span>Discount ({activeQuote.discount}%) · Tax ({activeQuote.tax}%)</span><strong>{money(quoteTotal(activeQuote) - Number(activeQuote.value || 0))}</strong></div><div className="crm-quote-total"><span>Total</span><strong>{money(quoteTotal(activeQuote))}</strong></div><small>Valid through {activeQuote.expiry} · Illustrative sample quote</small></div><div className="crm-modal-actions"><button className="crm-button" onClick={() => { setActiveQuote(null); openForm('quote', activeQuote); }}><Pencil size={14} /> Edit quote</button></div></section></div>}

      {toast && <div className="crm-toast" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}

function PageHeader({ eyebrow, title, subtitle, action }: { eyebrow: string; title: string; subtitle: string; action?: React.ReactNode }) {
  return <div className="crm-page-header"><div><span className="crm-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p></div><div className="crm-page-actions">{action}</div></div>;
}

function StatusTag({ value }: { value?: string }) {
  const tone = ['Won', 'Converted', 'Accepted', 'Done', 'Organization Admin'].includes(value || '')
    ? 'green'
    : ['High', 'Rejected', 'Lost', 'Unqualified'].includes(value || '')
      ? 'red'
      : ['Contacted', 'Medium', 'Sent', 'Sales Manager'].includes(value || '')
        ? 'orange'
        : 'purple';
  return <span className={`crm-status ${tone}`}>{value || '—'}</span>;
}

function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return <div className="crm-row-actions"><button type="button" aria-label="Edit record" onClick={onEdit}><Pencil size={14} /></button><button type="button" aria-label="Delete record" onClick={onDelete}><Trash2 size={14} /></button></div>;
}

function EmptyState({ text }: { text: string }) {
  return <div className="crm-empty"><FileText size={23} /><span>{text}</span></div>;
}
