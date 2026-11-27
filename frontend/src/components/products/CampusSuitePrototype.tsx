import React, { useMemo, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Bell,
  BookOpen,
  Building2,
  Bus,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CreditCard,
  Download,
  Fingerprint,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';

type CampusPage =
  | 'Dashboard'
  | 'Admissions'
  | 'Student Info'
  | 'Attendance'
  | 'Fees & Billing'
  | 'Examinations'
  | 'Timetable'
  | 'Transport'
  | 'Faculty & Staff'
  | 'Settings';

type RoleView = 'Admin' | 'Faculty' | 'Student' | 'Parent';
type AttendanceStatus = 'present' | 'late' | 'absent' | 'excused';

interface StudentAttendanceRow {
  id: string;
  roll: string;
  name: string;
  grade: string;
  verification: string;
  gate: string;
  status: AttendanceStatus;
  remark: string;
}

interface AdmissionRow {
  id: string;
  applicant: string;
  grade: string;
  parent: string;
  appliedOn: string;
  score: string;
  status: 'Pending Review' | 'Interview Scheduled' | 'Approved' | 'Waitlisted';
}

interface FeeRow {
  id: string;
  invoiceNo: string;
  student: string;
  grade: string;
  term: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

const NAV_GROUPS: Array<{
  title: string;
  items: Array<{ label: CampusPage; icon: LucideIcon; badge?: string; badgeTone?: 'blue' | 'red' | 'neutral' }>;
}> = [
  {
    title: 'CORE OPERATIONS',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard },
      { label: 'Admissions', icon: UserPlus, badge: '12 New', badgeTone: 'blue' },
      { label: 'Student Info', icon: GraduationCap, badge: '2,450', badgeTone: 'neutral' },
      { label: 'Attendance', icon: ClipboardCheck, badge: '94.6%', badgeTone: 'neutral' },
    ],
  },
  {
    title: 'FINANCE & LOGISTICS',
    items: [
      { label: 'Fees & Billing', icon: CreditCard, badge: '₹3.25L Due', badgeTone: 'red' },
      { label: 'Examinations', icon: Award },
      { label: 'Timetable', icon: CalendarDays },
      { label: 'Transport', icon: Bus },
    ],
  },
  {
    title: 'INSTITUTION',
    items: [
      { label: 'Faculty & Staff', icon: Users, badge: '128', badgeTone: 'neutral' },
      { label: 'Settings', icon: Settings },
    ],
  },
];

const INITIAL_ATTENDANCE: StudentAttendanceRow[] = [
  {
    id: '10A-01',
    roll: 'Roll #01',
    name: 'Ananya Verma',
    grade: 'Grade 10-A',
    verification: '08:12 AM',
    gate: 'Biometric Pod 2',
    status: 'present',
    remark: 'Regular punch',
  },
  {
    id: '10A-02',
    roll: 'Roll #02',
    name: 'Kabir Mehta',
    grade: 'Grade 10-A',
    verification: '08:15 AM',
    gate: 'Turnstile Gate 3',
    status: 'present',
    remark: 'RFID Tap Verified',
  },
  {
    id: '10A-03',
    roll: 'Roll #03',
    name: 'Diya Mohanty',
    grade: 'Grade 10-A',
    verification: 'SMS Alert Sent',
    gate: '+91 98765-43210',
    status: 'absent',
    remark: 'Parent notified via SMS',
  },
  {
    id: '10A-04',
    roll: 'Roll #04',
    name: 'Rohan Kulkarni',
    grade: 'Grade 10-A',
    verification: '08:28 AM',
    gate: 'Main Gate RF-01',
    status: 'late',
    remark: 'Bus Route 04 delay (12m)',
  },
  {
    id: '10A-05',
    roll: 'Roll #05',
    name: 'Sneha Nair',
    grade: 'Grade 10-A',
    verification: '08:09 AM',
    gate: 'Biometric Pod 1',
    status: 'present',
    remark: 'Regular punch',
  },
  {
    id: '10A-06',
    roll: 'Roll #06',
    name: 'Arjun Deshmukh',
    grade: 'Grade 10-A',
    verification: 'Medical Note',
    gate: 'Parent Portal',
    status: 'excused',
    remark: 'Approved medical leave',
  },
];

const INITIAL_ADMISSIONS: AdmissionRow[] = [
  { id: 'ADM-2041', applicant: 'Aarav Sharma', grade: 'Grade 9', parent: 'Vikram Sharma', appliedOn: '2026-10-12', score: '92%', status: 'Pending Review' },
  { id: 'ADM-2042', applicant: 'Meera Iyer', grade: 'Grade 11 (Science)', parent: 'Lakshmi Iyer', appliedOn: '2026-10-13', score: '95%', status: 'Interview Scheduled' },
  { id: 'ADM-2043', applicant: 'Ishaan Verma', grade: 'Grade 6', parent: 'Neha Verma', appliedOn: '2026-10-14', score: '88%', status: 'Approved' },
  { id: 'ADM-2044', applicant: 'Zara Khan', grade: 'Grade 10', parent: 'Tariq Khan', appliedOn: '2026-10-15', score: '84%', status: 'Waitlisted' },
];

const INITIAL_FEES: FeeRow[] = [
  { id: 'INV-901', invoiceNo: 'WVX-INV-901', student: 'Ananya Verma', grade: 'Grade 10-A', term: 'Term 2 Tuition', amount: 42500, dueDate: '2026-10-20', status: 'Paid' },
  { id: 'INV-902', invoiceNo: 'WVX-INV-902', student: 'Kabir Mehta', grade: 'Grade 10-A', term: 'Term 2 + Lab Fee', amount: 48000, dueDate: '2026-10-25', status: 'Pending' },
  { id: 'INV-903', invoiceNo: 'WVX-INV-903', student: 'Diya Mohanty', grade: 'Grade 10-A', term: 'Term 2 + Transport', amount: 51500, dueDate: '2026-10-10', status: 'Overdue' },
  { id: 'INV-904', invoiceNo: 'WVX-INV-904', student: 'Rohan Kulkarni', grade: 'Grade 10-A', term: 'Term 2 Tuition', amount: 42500, dueDate: '2026-10-18', status: 'Paid' },
];

const TIMETABLE_ROWS = [
  { period: '08:30 – 09:20', mon: 'Mathematics (R-204)', tue: 'Physics Lab (Lab-2)', wed: 'Mathematics (R-204)', thu: 'English Lit (R-108)', fri: 'Computer Sci (CS-1)' },
  { period: '09:25 – 10:15', mon: 'Physics (R-201)', tue: 'Physics Lab (Lab-2)', wed: 'Chemistry (R-205)', thu: 'Mathematics (R-204)', fri: 'History (R-112)' },
  { period: '10:35 – 11:25', mon: 'English Lit (R-108)', tue: 'Mathematics (R-204)', wed: 'Computer Sci (CS-1)', thu: 'Biology (Lab-1)', fri: 'Mathematics (R-204)' },
  { period: '11:30 – 12:20', mon: 'Computer Sci (CS-1)', tue: 'English Lit (R-108)', wed: 'Physics (R-201)', thu: 'Chemistry (R-205)', fri: 'Sports / Club' },
];

const FACULTY_ROWS = [
  { id: 'FAC-01', name: 'Dr. A. Krishnamurthy', dept: 'Administration', role: 'Director / Principal', load: '12 hrs/wk', room: 'Admin Block' },
  { id: 'FAC-02', name: 'Prof. Sunita Menon', dept: 'Mathematics', role: 'Senior HOD · Grade 10-A', load: '22 hrs/wk', room: 'Room 204' },
  { id: 'FAC-03', name: 'Rajeshwar Rao', dept: 'Physics & Labs', role: 'Lead Lab Instructor', load: '20 hrs/wk', room: 'Physics Lab 2' },
  { id: 'FAC-04', name: 'Claire D’Souza', dept: 'Computer Science', role: 'AI & Coding Faculty', load: '18 hrs/wk', room: 'CS Hub 1' },
];

const FLEET_ROUTES = [
  { route: 'Route 01 · Whitefield Express', busNo: 'KA-01-F-4412', driver: 'Suresh Gowda', occupancy: '38 / 42 seats', status: 'On Time', eta: '08:05 AM Arrival' },
  { route: 'Route 04 · Indiranagar Loop', busNo: 'KA-01-F-4418', driver: 'Manjunath K.', occupancy: '40 / 42 seats', status: 'Delayed 8m', eta: 'Traffic at Domlur' },
  { route: 'Route 07 · Koramangala Hub', busNo: 'KA-01-F-4425', driver: 'Prakash R.', occupancy: '34 / 42 seats', status: 'On Time', eta: '08:02 AM Arrival' },
];

const EXAMS_DATA = [
  { subject: 'Mathematics (Adv. Calc)', date: 'Nov 04, 2026', time: '09:00 AM', room: 'Hall A-1', avgScore: '86.4%', published: true },
  { subject: 'Physics Theory & Lab', date: 'Nov 06, 2026', time: '09:00 AM', room: 'Hall B-2', avgScore: '82.1%', published: true },
  { subject: 'Computer Science (Python)', date: 'Nov 08, 2026', time: '09:00 AM', room: 'CS Lab 1', avgScore: '91.8%', published: false },
  { subject: 'English Literature', date: 'Nov 11, 2026', time: '09:00 AM', room: 'Hall A-1', avgScore: '84.9%', published: false },
];

export function CampusSuitePrototype() {
  const [page, setPage] = useState<CampusPage>('Attendance');
  const [role, setRole] = useState<RoleView>('Admin');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [sessionFilter, setSessionFilter] = useState('Daily Homeroom Roll Call');
  const [attendance, setAttendance] = useState<StudentAttendanceRow[]>(INITIAL_ATTENDANCE);
  const [admissions, setAdmissions] = useState<AdmissionRow[]>(INITIAL_ADMISSIONS);
  const [fees, setFees] = useState<FeeRow[]>(INITIAL_FEES);
  const [exams, setExams] = useState(EXAMS_DATA);
  const [biometricSync, setBiometricSync] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [toast, setToast] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 3400);
  };

  const attendanceCounts = useMemo(() => {
    const total = attendance.length;
    const present = attendance.filter((s) => s.status === 'present').length;
    const absent = attendance.filter((s) => s.status === 'absent').length;
    const late = attendance.filter((s) => s.status === 'late').length;
    const excused = attendance.filter((s) => s.status === 'excused').length;
    return { total, present, absent, late, excused };
  }, [attendance]);

  const filteredAttendance = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return attendance;
    return attendance.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.roll.toLowerCase().includes(q)
    );
  }, [attendance, search]);

  const updateAttendanceStatus = (id: string, status: AttendanceStatus) => {
    setAttendance((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status,
              remark:
                status === 'present'
                  ? 'Marked present'
                  : status === 'late'
                    ? 'Arrived after bell'
                    : status === 'absent'
                      ? 'Parent alert queued'
                      : 'Excused leave',
            }
          : row
      )
    );
    notify(`Updated ${id} status to ${status.toUpperCase()}`);
  };

  const markAllPresent = () => {
    setAttendance((prev) =>
      prev.map((row) => ({ ...row, status: 'present', remark: 'Batch marked present' }))
    );
    notify('All Grade 10-A students marked Present.');
  };

  const notifyAbsentees = () => {
    const absentees = attendance.filter((s) => s.status === 'absent');
    if (absentees.length === 0) {
      notify('No unexcused absentees to notify.');
      return;
    }
    notify(`SMS & Parent Portal alert dispatched for ${absentees.length} absentee(s).`);
  };

  const updateAdmissionStatus = (id: string, status: AdmissionRow['status']) => {
    setAdmissions((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    notify(`Application ${id} updated to ${status}`);
  };

  const recordFeePayment = (id: string) => {
    setFees((prev) => prev.map((f) => (f.id === id ? { ...f, status: 'Paid' } : f)));
    notify(`Payment recorded and receipt issued for ${id}`);
  };

  const toggleExamPublish = (subject: string) => {
    setExams((prev) =>
      prev.map((ex) => (ex.subject === subject ? { ...ex, published: !ex.published } : ex))
    );
    notify(`Updated report card visibility for ${subject}`);
  };

  return (
    <div
      data-testid="campus-suite-dashboard"
      className="rounded-2xl border border-wvx-border bg-[#f9f9ff] text-[#111c2c] overflow-hidden shadow-lg relative"
    >
      {/* Top Bar */}
      <header className="bg-white/95 border-b border-[#d8e3fa] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="lg:hidden p-1.5 rounded-lg bg-[#f0f3ff] text-[#14213d] hover:bg-[#dee9ff]"
            aria-label="Toggle Campus Menu"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-[#14213d] text-white flex items-center justify-center font-bold text-sm">
              W
            </div>
            <div>
              <div className="text-xs font-bold tracking-tight text-[#000a24] leading-none">
                WEVAXIO
              </div>
              <div className="text-[11px] font-medium text-[#45464d]">Campus Suite</div>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-2 bg-[#f0f3ff] px-3 py-1.5 rounded-lg">
            <Building2 className="w-3.5 h-3.5 text-[#2850ce]" />
            <div className="leading-tight">
              <div className="text-[11px] font-semibold text-[#111c2c]">Westbridge International</div>
              <div className="text-[10px] text-[#45464d]">Main Campus, Bengaluru · AY 2026–2027</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-1 max-w-xs">
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 text-[#75777e] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Students, Staff, Invoices..."
              className="w-full rounded-lg bg-[#f0f3ff] pl-8 pr-3 py-1.5 text-xs text-[#111c2c] placeholder:text-[#75777e] focus:outline-none focus:ring-2 focus:ring-[#2850ce]/30"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-[#f0f3ff] p-1 rounded-lg gap-0.5">
            {(['Admin', 'Faculty', 'Student', 'Parent'] as RoleView[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRole(r);
                  notify(`Switched preview perspective to ${r} View`);
                }}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                  role === r
                    ? 'bg-[#000a24] text-white'
                    : 'text-[#45464d] hover:text-[#111c2c]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPage('Admissions')}
            className="inline-flex items-center gap-1 rounded-lg bg-[#2850ce] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#476ae8] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Create
          </button>
          <button
            type="button"
            onClick={() => notify('4 Campus Alerts: Bus Route 04 delayed 8m, 2 unexcused absences in 10-A')}
            className="relative p-1.5 rounded-lg text-[#45464d] hover:bg-[#dee9ff]"
            aria-label="Campus Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#ba1a1a] text-[10px] font-bold text-white flex items-center justify-center">
              4
            </span>
          </button>
        </div>
      </header>

      <div className="flex min-h-[600px] relative">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'flex absolute inset-y-0 left-0 z-30 shadow-xl' : 'hidden lg:flex'
          } w-60 shrink-0 flex-col bg-white border-r border-[#d8e3fa] p-3 justify-between`}
        >
          <div className="space-y-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#75777e]">
                  {group.title}
                </div>
                <nav className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = page === item.label;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          setPage(item.label);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all ${
                          active
                            ? 'bg-[#14213d] text-white font-semibold shadow-sm'
                            : 'text-[#45464d] hover:bg-[#e7eeff] hover:text-[#111c2c]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        {item.badge && (
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                              active
                                ? 'bg-white/20 text-white'
                                : item.badgeTone === 'red'
                                  ? 'bg-[#ffdad6] text-[#93000a]'
                                  : item.badgeTone === 'blue'
                                    ? 'bg-[#dde1ff] text-[#001452]'
                                    : 'bg-[#dee9ff] text-[#45464d]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#f0f3ff] p-3 flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-2 font-semibold text-[#111c2c]">
              <span className="h-2 w-2 rounded-full bg-[#2850ce]" />
              System Cloud Sync
            </span>
            <span className="text-[#75777e]">v4.8</span>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 p-4 md:p-6 overflow-x-auto space-y-5">
          {page === 'Dashboard' && (
            <>
              <div className="rounded-xl bg-white p-5 shadow-sm border border-[#d8e3fa] space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2850ce]">
                  {role} Executive Overview · AY 2026–2027
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#000a24]">
                  Westbridge International Campus Command Center
                </h3>
                <p className="max-w-4xl text-xs md:text-sm text-[#45464d] leading-relaxed">
                  Unified school management suite covering live biometric attendance, admissions,
                  fee billing, examination grading, faculty workloads, and GPS transport tracking.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPage('Attendance')}
                    className="rounded-lg bg-[#2850ce] text-white px-3.5 py-2 text-xs font-semibold hover:bg-[#476ae8]"
                  >
                    Open Grade 10-A Attendance
                  </button>
                  <button
                    type="button"
                    onClick={() => setPage('Fees & Billing')}
                    className="rounded-lg bg-[#f0f3ff] text-[#14213d] px-3.5 py-2 text-xs font-semibold hover:bg-[#dee9ff]"
                  >
                    Inspect Fee Ledger
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                {[
                  { label: 'Total Enrolled', value: '2,450', sub: '+6.4% vs AY25', icon: GraduationCap },
                  { label: 'Attendance Today', value: '94.6%', sub: 'Biometric & RFID live', icon: ClipboardCheck },
                  { label: 'Term Fee Collection', value: '₹48.5L', sub: '₹3.25L pending due', icon: CreditCard },
                  { label: 'Active Faculty', value: '128', sub: '18 departments synced', icon: Users },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={kpi.label} className="rounded-xl bg-white p-4 shadow-sm border border-[#d8e3fa]">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[#45464d]">
                        <span>{kpi.label}</span>
                        <Icon className="w-4 h-4 text-[#2850ce]" />
                      </div>
                      <div className="text-2xl font-bold text-[#000a24] mt-2">{kpi.value}</div>
                      <div className="text-[11px] text-[#2850ce] font-medium mt-1">{kpi.sub}</div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-4 shadow-sm border border-[#d8e3fa] space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#000a24]">Recent Admissions Pipeline</h4>
                    <button type="button" onClick={() => setPage('Admissions')} className="text-xs font-semibold text-[#2850ce] hover:underline">
                      View all →
                    </button>
                  </div>
                  <div className="space-y-2">
                    {admissions.slice(0, 3).map((a) => (
                      <div key={a.id} className="flex items-center justify-between rounded-lg bg-[#f0f3ff] px-3 py-2 text-xs">
                        <div>
                          <div className="font-semibold text-[#111c2c]">{a.applicant}</div>
                          <div className="text-[11px] text-[#45464d]">{a.grade} · Score {a.score}</div>
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#2850ce]">
                          {a.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-white p-4 shadow-sm border border-[#d8e3fa] space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#000a24]">Live Fleet & Operations</h4>
                    <button type="button" onClick={() => setPage('Transport')} className="text-xs font-semibold text-[#2850ce] hover:underline">
                      Track fleet →
                    </button>
                  </div>
                  <div className="space-y-2">
                    {FLEET_ROUTES.map((bus) => (
                      <div key={bus.route} className="flex items-center justify-between rounded-lg bg-[#f0f3ff] px-3 py-2 text-xs">
                        <div>
                          <div className="font-semibold text-[#111c2c]">{bus.route}</div>
                          <div className="text-[11px] text-[#45464d]">{bus.busNo} · {bus.eta}</div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            bus.status === 'On Time'
                              ? 'bg-[#dde1ff] text-[#001452]'
                              : 'bg-[#ffdad6] text-[#93000a]'
                          }`}
                        >
                          {bus.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {page === 'Attendance' && (
            <>
              {/* Command Toolbar */}
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 bg-white p-4 rounded-xl shadow-sm border border-[#d8e3fa]">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 bg-[#f0f3ff] px-3 py-2 rounded-lg">
                    <GraduationCap className="w-4 h-4 text-[#2850ce]" />
                    <div>
                      <div className="text-[10px] text-[#45464d]">Class &amp; Division</div>
                      <div className="text-xs font-bold text-[#111c2c] flex items-center gap-1.5">
                        Grade 10-A
                        <span className="px-2 py-0.5 rounded-full bg-[#dde1ff] text-[#001452] text-[10px]">
                          Secondary Wing
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-[#f0f3ff] px-3 py-2 rounded-lg">
                    <BookOpen className="w-4 h-4 text-[#75777e]" />
                    <div>
                      <div className="text-[10px] text-[#45464d]">Session Register</div>
                      <select
                        value={sessionFilter}
                        onChange={(e) => setSessionFilter(e.target.value)}
                        className="bg-transparent text-xs font-semibold text-[#111c2c] focus:outline-none cursor-pointer"
                      >
                        <option>Daily Homeroom Roll Call</option>
                        <option>Mathematics (Adv. Calc)</option>
                        <option>Physics Lab (Sec 2)</option>
                        <option>English Literature</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={markAllPresent}
                    className="inline-flex items-center gap-1.5 bg-[#f0f3ff] text-[#2850ce] hover:bg-[#dde1ff] font-semibold text-xs px-3 py-2 rounded-lg transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mark All Present
                  </button>
                  <button
                    type="button"
                    onClick={notifyAbsentees}
                    className="inline-flex items-center gap-1.5 bg-[#14213d] text-white hover:bg-[#000a24] font-semibold text-xs px-3 py-2 rounded-lg transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" /> Notify Absentees
                    <span className="bg-[#ba1a1a] text-white px-1.5 py-0.2 rounded-full text-[10px] font-bold">
                      {attendanceCounts.absent}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => notify('Exported Grade 10-A Attendance Register (.xlsx)')}
                    className="inline-flex items-center gap-1 bg-[#f0f3ff] text-[#45464d] hover:text-[#111c2c] font-semibold text-xs px-3 py-2 rounded-lg"
                  >
                    <Download className="w-3.5 h-3.5" /> Export
                  </button>
                </div>
              </div>

              {/* Real-time 5 KPI strip */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-[#d8e3fa]">
                  <div className="text-[10px] uppercase font-semibold text-[#45464d]">Total Enrolled</div>
                  <div className="text-xl font-bold text-[#111c2c] mt-1">{attendanceCounts.total}</div>
                  <div className="w-full bg-[#dee9ff] h-1.5 rounded-full mt-2">
                    <div className="bg-[#000a24] h-full rounded-full w-full" />
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-[#d8e3fa]">
                  <div className="text-[10px] uppercase font-semibold text-[#45464d]">Present Today</div>
                  <div className="text-xl font-bold text-[#2850ce] mt-1">{attendanceCounts.present}</div>
                  <div className="w-full bg-[#dee9ff] h-1.5 rounded-full mt-2">
                    <div
                      className="bg-[#2850ce] h-full rounded-full transition-all"
                      style={{ width: `${(attendanceCounts.present / attendanceCounts.total) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-[#d8e3fa]">
                  <div className="text-[10px] uppercase font-semibold text-[#45464d]">Unexcused Absent</div>
                  <div className="text-xl font-bold text-[#ba1a1a] mt-1">{attendanceCounts.absent}</div>
                  <div className="w-full bg-[#dee9ff] h-1.5 rounded-full mt-2">
                    <div
                      className="bg-[#ba1a1a] h-full rounded-full transition-all"
                      style={{ width: `${(attendanceCounts.absent / attendanceCounts.total) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-[#d8e3fa]">
                  <div className="text-[10px] uppercase font-semibold text-[#45464d]">Late Arrival</div>
                  <div className="text-xl font-bold text-[#111c2c] mt-1">{attendanceCounts.late}</div>
                  <div className="w-full bg-[#dee9ff] h-1.5 rounded-full mt-2">
                    <div
                      className="bg-[#476ae8] h-full rounded-full transition-all"
                      style={{ width: `${(attendanceCounts.late / attendanceCounts.total) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-[#d8e3fa] col-span-2 md:col-span-1">
                  <div className="text-[10px] uppercase font-semibold text-[#45464d]">Medical / Excused</div>
                  <div className="text-xl font-bold text-[#45464d] mt-1">{attendanceCounts.excused}</div>
                  <div className="w-full bg-[#dee9ff] h-1.5 rounded-full mt-2">
                    <div
                      className="bg-[#75777e] h-full rounded-full transition-all"
                      style={{ width: `${(attendanceCounts.excused / attendanceCounts.total) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Register Table */}
              <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#e7eeff] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#111c2c]">
                        Class 10-A Session Register · {sessionFilter}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#dee9ff] text-[#2850ce] text-[10px] font-bold">
                        Live Stream
                      </span>
                    </div>
                    <p className="text-[11px] text-[#45464d]">
                      Automated synchronization via Hallway Gate RF-04 &amp; Biometric Hub 2
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="bg-[#f0f3ff] text-[#45464d] text-[10px] uppercase tracking-wider">
                        <th className="py-2.5 px-4 font-semibold">Student &amp; Roll No.</th>
                        <th className="py-2.5 px-3 font-semibold">Verification &amp; Log</th>
                        <th className="py-2.5 px-4 font-semibold text-center">Status Action Toggle</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs divide-y divide-[#e7eeff]">
                      {filteredAttendance.map((row) => (
                        <tr key={row.id} className={row.status === 'absent' ? 'bg-[#ffdad6]/25' : 'hover:bg-[#f0f3ff]/50'}>
                          <td className="py-3 px-4">
                            <div className="font-semibold text-[#111c2c]">{row.name}</div>
                            <div className="text-[11px] text-[#45464d]">
                              <span className="font-bold text-[#2850ce]">{row.roll}</span> · UID {row.id}
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#dde1ff] text-[#001452] px-2 py-0.5 text-[10px] font-bold">
                              <Fingerprint className="w-3 h-3" /> {row.verification}
                            </span>
                            <div className="text-[10px] text-[#75777e] mt-0.5">{row.gate}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center bg-[#f0f3ff] p-1 rounded-lg gap-1 max-w-[260px] mx-auto">
                              {(['present', 'late', 'absent', 'excused'] as AttendanceStatus[]).map((st) => {
                                const active = row.status === st;
                                const activeClass =
                                  st === 'absent'
                                    ? 'bg-[#ba1a1a] text-white'
                                    : st === 'late'
                                      ? 'bg-[#476ae8] text-white'
                                      : st === 'excused'
                                        ? 'bg-[#14213d] text-white'
                                        : 'bg-[#2850ce] text-white';
                                return (
                                  <button
                                    key={st}
                                    type="button"
                                    onClick={() => updateAttendanceStatus(row.id, st)}
                                    className={`flex-1 py-1 px-2 rounded text-[10px] font-semibold capitalize transition-all ${
                                      active ? activeClass : 'text-[#45464d] hover:text-[#111c2c]'
                                    }`}
                                  >
                                    {st}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right text-[11px] text-[#45464d] italic">
                            {row.remark}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {page === 'Admissions' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] overflow-hidden">
              <div className="p-4 border-b border-[#e7eeff] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#000a24]">Admissions Management System</h3>
                  <p className="text-xs text-[#45464d]">Review applications, schedule interviews, and approve enrollments.</p>
                </div>
                <span className="rounded-full bg-[#dde1ff] text-[#001452] px-3 py-1 text-xs font-bold">
                  {admissions.length} Active Applications
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#f0f3ff] text-[#45464d] text-[10px] uppercase tracking-wider">
                      <th className="py-2.5 px-4">Applicant</th>
                      <th className="py-2.5 px-3">Grade</th>
                      <th className="py-2.5 px-3">Parent / Guardian</th>
                      <th className="py-2.5 px-3">Assessment</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-4 text-right">Decision</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs divide-y divide-[#e7eeff]">
                    {admissions.map((adm) => (
                      <tr key={adm.id} className="hover:bg-[#f0f3ff]/50">
                        <td className="py-3 px-4 font-semibold text-[#111c2c]">
                          {adm.applicant}
                          <div className="text-[10px] text-[#75777e]">{adm.id} · {adm.appliedOn}</div>
                        </td>
                        <td className="py-3 px-3">{adm.grade}</td>
                        <td className="py-3 px-3">{adm.parent}</td>
                        <td className="py-3 px-3 font-bold text-[#2850ce]">{adm.score}</td>
                        <td className="py-3 px-3">
                          <span className="rounded-full bg-[#dee9ff] text-[#001452] px-2.5 py-0.5 text-[10px] font-bold">
                            {adm.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right space-x-1.5">
                          <button
                            type="button"
                            onClick={() => updateAdmissionStatus(adm.id, 'Approved')}
                            className="rounded bg-[#2850ce] text-white px-2.5 py-1 text-[10px] font-semibold hover:bg-[#476ae8]"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => updateAdmissionStatus(adm.id, 'Interview Scheduled')}
                            className="rounded bg-[#f0f3ff] text-[#14213d] px-2.5 py-1 text-[10px] font-semibold hover:bg-[#dee9ff]"
                          >
                            Interview
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {page === 'Student Info' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#000a24]">Student Information Directory</h3>
                  <p className="text-xs text-[#45464d]">Grade 10-A active roster synced with Attendance &amp; Billing.</p>
                </div>
                <span className="text-xs font-semibold text-[#2850ce]">Showing {filteredAttendance.length} profiles</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {filteredAttendance.map((s) => (
                  <div key={s.id} className="rounded-xl bg-[#f0f3ff] p-4 space-y-2 border border-[#d8e3fa]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#2850ce]">{s.roll}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#111c2c]">
                        {s.grade}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#000a24]">{s.name}</div>
                    <div className="text-[11px] text-[#45464d]">Gate Log: {s.gate} ({s.verification})</div>
                    <div className="pt-2 border-t border-[#d8e3fa] flex items-center justify-between text-[11px]">
                      <span className="text-[#45464d]">Status today:</span>
                      <span className="font-bold uppercase text-[#2850ce]">{s.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'Fees & Billing' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] overflow-hidden">
              <div className="p-4 border-b border-[#e7eeff] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#000a24]">Fees &amp; Billing Management</h3>
                  <p className="text-xs text-[#45464d]">Term invoices, automated reminders, and instant digital receipts.</p>
                </div>
                <span className="rounded-full bg-[#ffdad6] text-[#93000a] px-3 py-1 text-xs font-bold">
                  Pending: ₹{fees.filter((f) => f.status !== 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#f0f3ff] text-[#45464d] text-[10px] uppercase tracking-wider">
                      <th className="py-2.5 px-4">Invoice</th>
                      <th className="py-2.5 px-3">Student</th>
                      <th className="py-2.5 px-3">Term</th>
                      <th className="py-2.5 px-3">Amount</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs divide-y divide-[#e7eeff]">
                    {fees.map((fee) => (
                      <tr key={fee.id} className="hover:bg-[#f0f3ff]/50">
                        <td className="py-3 px-4 font-mono font-semibold text-[#111c2c]">{fee.invoiceNo}</td>
                        <td className="py-3 px-3">
                          <div className="font-semibold">{fee.student}</div>
                          <div className="text-[10px] text-[#75777e]">{fee.grade}</div>
                        </td>
                        <td className="py-3 px-3">{fee.term}</td>
                        <td className="py-3 px-3 font-bold">₹{fee.amount.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              fee.status === 'Paid'
                                ? 'bg-[#dde1ff] text-[#001452]'
                                : fee.status === 'Overdue'
                                  ? 'bg-[#ffdad6] text-[#93000a]'
                                  : 'bg-[#e7eeff] text-[#45464d]'
                            }`}
                          >
                            {fee.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {fee.status === 'Paid' ? (
                            <span className="text-[11px] font-semibold text-[#2850ce]">Receipt Issued</span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => recordFeePayment(fee.id)}
                              className="rounded bg-[#2850ce] text-white px-2.5 py-1 text-[10px] font-semibold hover:bg-[#476ae8]"
                            >
                              Record Payment
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {page === 'Examinations' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] p-4 space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#000a24]">Examination &amp; Report Card Management</h3>
                <p className="text-xs text-[#45464d]">Mid-Term Assessment Schedule &amp; Parent Portal Report Card Publishing.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {exams.map((ex) => (
                  <div key={ex.subject} className="rounded-xl bg-[#f0f3ff] p-4 border border-[#d8e3fa] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-[#000a24]">{ex.subject}</div>
                      <div className="text-[11px] text-[#45464d] mt-0.5">
                        {ex.date} · {ex.time} · {ex.room}
                      </div>
                      <div className="text-xs font-semibold text-[#2850ce] mt-1">Class Avg: {ex.avgScore}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleExamPublish(ex.subject)}
                      className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        ex.published
                          ? 'bg-[#2850ce] text-white'
                          : 'bg-white text-[#14213d] border border-[#c5c6ce]'
                      }`}
                    >
                      {ex.published ? 'Published' : 'Publish Cards'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'Timetable' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] overflow-hidden">
              <div className="p-4 border-b border-[#e7eeff]">
                <h3 className="text-base font-bold text-[#000a24]">Master Timetable &amp; Room Allocation (Grade 10-A)</h3>
                <p className="text-xs text-[#45464d]">Weekly schedule synchronized with Teacher Workload &amp; Lab Directorate.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px] text-xs">
                  <thead>
                    <tr className="bg-[#f0f3ff] text-[#45464d] text-[10px] uppercase tracking-wider">
                      <th className="py-2.5 px-4">Period</th>
                      <th className="py-2.5 px-3">Monday</th>
                      <th className="py-2.5 px-3">Tuesday</th>
                      <th className="py-2.5 px-3">Wednesday</th>
                      <th className="py-2.5 px-3">Thursday</th>
                      <th className="py-2.5 px-3">Friday</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7eeff]">
                    {TIMETABLE_ROWS.map((row) => (
                      <tr key={row.period} className="hover:bg-[#f0f3ff]/50">
                        <td className="py-3 px-4 font-mono font-semibold text-[#2850ce]">{row.period}</td>
                        <td className="py-3 px-3">{row.mon}</td>
                        <td className="py-3 px-3">{row.tue}</td>
                        <td className="py-3 px-3">{row.wed}</td>
                        <td className="py-3 px-3">{row.thu}</td>
                        <td className="py-3 px-3">{row.fri}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {page === 'Transport' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] p-4 space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#000a24]">School Bus &amp; Transport Fleet Tracker</h3>
                <p className="text-xs text-[#45464d]">Live GPS route telemetry, driver assignment, and student boarding capacity.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {FLEET_ROUTES.map((bus) => (
                  <div key={bus.route} className="rounded-xl bg-[#f0f3ff] p-4 border border-[#d8e3fa] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-[#2850ce]">{bus.busNo}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          bus.status === 'On Time' ? 'bg-[#dde1ff] text-[#001452]' : 'bg-[#ffdad6] text-[#93000a]'
                        }`}
                      >
                        {bus.status}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#000a24]">{bus.route}</div>
                    <div className="text-xs text-[#45464d]">Driver: {bus.driver}</div>
                    <div className="text-xs text-[#45464d]">Capacity: {bus.occupancy}</div>
                    <div className="pt-2 border-t border-[#d8e3fa] text-[11px] font-semibold text-[#111c2c] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#2850ce]" /> {bus.eta}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'Faculty & Staff' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] p-4 space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#000a24]">Faculty &amp; Staff Management Directory</h3>
                <p className="text-xs text-[#45464d]">Department heads, teaching workload dispatch, and homeroom assignments.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {FACULTY_ROWS.map((f) => (
                  <div key={f.id} className="rounded-xl bg-[#f0f3ff] p-4 border border-[#d8e3fa] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-[#000a24] flex items-center gap-1.5">
                        {f.name} <BadgeCheck className="w-4 h-4 text-[#2850ce]" />
                      </div>
                      <div className="text-xs text-[#45464d]">{f.role} · {f.dept}</div>
                      <div className="text-[11px] text-[#75777e] mt-1">{f.room} · {f.load}</div>
                    </div>
                    <span className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-mono font-bold text-[#2850ce]">
                      {f.id}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'Settings' && (
            <div className="bg-white rounded-xl shadow-sm border border-[#d8e3fa] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#2850ce]" />
                <h3 className="text-base font-bold text-[#000a24]">Institutional Settings · Westbridge International</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl bg-[#f0f3ff] p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#111c2c]">Biometric &amp; RFID Turnstile Sync</div>
                    <div className="text-[#45464d]">Auto-mark attendance on gate tap</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBiometricSync((v) => !v);
                      notify(`Biometric sync ${!biometricSync ? 'enabled' : 'paused'}`);
                    }}
                    className={`px-3 py-1 rounded-full font-bold ${
                      biometricSync ? 'bg-[#2850ce] text-white' : 'bg-white text-[#45464d]'
                    }`}
                  >
                    {biometricSync ? 'Enabled' : 'Paused'}
                  </button>
                </div>
                <div className="rounded-xl bg-[#f0f3ff] p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#111c2c]">Automated Absentee Parent SMS</div>
                    <div className="text-[#45464d]">Dispatch alert 15 mins after Period 1</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSmsAlerts((v) => !v);
                      notify(`Parent SMS alerts ${!smsAlerts ? 'enabled' : 'disabled'}`);
                    }}
                    className={`px-3 py-1 rounded-full font-bold ${
                      smsAlerts ? 'bg-[#2850ce] text-white' : 'bg-white text-[#45464d]'
                    }`}
                  >
                    {smsAlerts ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#14213d] text-white px-4 py-2.5 text-xs font-medium shadow-xl flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#9ecaff]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

