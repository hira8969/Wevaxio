// WEVAXIO PeopleSphere – Mock Data
// All data is fictional for prototype purposes only

export const psCurrentUser = {
  id: 'u001',
  name: 'Hira Farooq',
  email: 'hira@wevaxio.com',
  role: 'HR Administrator',
  avatar: 'HF',
  department: 'Human Resources',
};

export const psDepartments = [
  { id: 'd1', name: 'Engineering', head: 'Zain Ali', employees: 42, budget: 580000, status: 'active' },
  { id: 'd2', name: 'Human Resources', head: 'Hira Farooq', employees: 8, budget: 120000, status: 'active' },
  { id: 'd3', name: 'Marketing', head: 'Sara Baig', employees: 15, budget: 210000, status: 'active' },
  { id: 'd4', name: 'Finance', head: 'Ahmed Raza', employees: 12, budget: 180000, status: 'active' },
  { id: 'd5', name: 'Product', head: 'Nida Khan', employees: 18, budget: 260000, status: 'active' },
  { id: 'd6', name: 'Operations', head: 'Omar Sheikh', employees: 22, budget: 310000, status: 'active' },
  { id: 'd7', name: 'Sales', head: 'Bilal Tahir', employees: 24, budget: 350000, status: 'active' },
  { id: 'd8', name: 'Customer Support', head: 'Faiza Malik', employees: 19, budget: 220000, status: 'active' },
];

export const psEmployees = [
  { id: 'e001', name: 'Zain Ali', email: 'zain.ali@wevaxio.com', department: 'Engineering', designation: 'VP of Engineering', status: 'active', joinDate: '2020-03-15', salary: 185000, phone: '+92-300-1234567', avatar: 'ZA', shift: 'Morning', employeeId: 'WVX-0001' },
  { id: 'e002', name: 'Sara Baig', email: 'sara.baig@wevaxio.com', department: 'Marketing', designation: 'Marketing Director', status: 'active', joinDate: '2021-06-01', salary: 155000, phone: '+92-300-2345678', avatar: 'SB', shift: 'Morning', employeeId: 'WVX-0002' },
  { id: 'e003', name: 'Ahmed Raza', email: 'ahmed.raza@wevaxio.com', department: 'Finance', designation: 'CFO', status: 'active', joinDate: '2019-11-20', salary: 220000, phone: '+92-300-3456789', avatar: 'AR', shift: 'Morning', employeeId: 'WVX-0003' },
  { id: 'e004', name: 'Nida Khan', email: 'nida.khan@wevaxio.com', department: 'Product', designation: 'Product Manager', status: 'active', joinDate: '2022-02-14', salary: 145000, phone: '+92-300-4567890', avatar: 'NK', shift: 'Morning', employeeId: 'WVX-0004' },
  { id: 'e005', name: 'Omar Sheikh', email: 'omar.sheikh@wevaxio.com', department: 'Operations', designation: 'Operations Manager', status: 'active', joinDate: '2021-09-05', salary: 130000, phone: '+92-300-5678901', avatar: 'OS', shift: 'Evening', employeeId: 'WVX-0005' },
  { id: 'e006', name: 'Bilal Tahir', email: 'bilal.tahir@wevaxio.com', department: 'Sales', designation: 'Sales Lead', status: 'active', joinDate: '2022-05-18', salary: 110000, phone: '+92-300-6789012', avatar: 'BT', shift: 'Morning', employeeId: 'WVX-0006' },
  { id: 'e007', name: 'Faiza Malik', email: 'faiza.malik@wevaxio.com', department: 'Customer Support', designation: 'Support Manager', status: 'active', joinDate: '2023-01-10', salary: 95000, phone: '+92-300-7890123', avatar: 'FM', shift: 'Evening', employeeId: 'WVX-0007' },
  { id: 'e008', name: 'Ali Hussain', email: 'ali.hussain@wevaxio.com', department: 'Engineering', designation: 'Senior Developer', status: 'active', joinDate: '2022-08-22', salary: 125000, phone: '+92-300-8901234', avatar: 'AH', shift: 'Morning', employeeId: 'WVX-0008' },
  { id: 'e009', name: 'Rabia Qureshi', email: 'rabia.qureshi@wevaxio.com', department: 'HR', designation: 'HR Specialist', status: 'on-leave', joinDate: '2023-03-01', salary: 85000, phone: '+92-300-9012345', avatar: 'RQ', shift: 'Morning', employeeId: 'WVX-0009' },
  { id: 'e010', name: 'Hamza Siddiqui', email: 'hamza.siddiqui@wevaxio.com', department: 'Engineering', designation: 'Full Stack Developer', status: 'active', joinDate: '2023-06-12', salary: 105000, phone: '+92-300-0123456', avatar: 'HS', shift: 'Morning', employeeId: 'WVX-0010' },
  { id: 'e011', name: 'Mariam Akhtar', email: 'mariam.akhtar@wevaxio.com', department: 'Design', designation: 'UI/UX Designer', status: 'active', joinDate: '2023-09-01', salary: 98000, phone: '+92-301-1234567', avatar: 'MA', shift: 'Morning', employeeId: 'WVX-0011' },
  { id: 'e012', name: 'Usman Farooq', email: 'usman.farooq@wevaxio.com', department: 'Finance', designation: 'Financial Analyst', status: 'inactive', joinDate: '2021-04-20', salary: 90000, phone: '+92-301-2345678', avatar: 'UF', shift: 'Morning', employeeId: 'WVX-0012' },
];

export const psLeaveRequests = [
  { id: 'l001', employeeId: 'e002', employeeName: 'Sara Baig', type: 'Annual Leave', from: '2026-12-02', to: '2026-12-05', days: 4, reason: 'Family vacation', status: 'pending', appliedOn: '2026-11-25' },
  { id: 'l002', employeeId: 'e005', employeeName: 'Omar Sheikh', type: 'Sick Leave', from: '2026-11-28', to: '2026-11-29', days: 2, reason: 'Flu & fever', status: 'approved', appliedOn: '2026-11-27' },
  { id: 'l003', employeeId: 'e008', employeeName: 'Ali Hussain', type: 'Emergency Leave', from: '2026-11-30', to: '2026-11-30', days: 1, reason: 'Family emergency', status: 'approved', appliedOn: '2026-11-29' },
  { id: 'l004', employeeId: 'e011', employeeName: 'Mariam Akhtar', type: 'Annual Leave', from: '2026-12-10', to: '2026-12-15', days: 6, reason: 'Wedding ceremony', status: 'pending', appliedOn: '2026-11-20' },
  { id: 'l005', employeeId: 'e006', employeeName: 'Bilal Tahir', type: 'Annual Leave', from: '2026-12-20', to: '2026-12-24', days: 5, reason: 'Year-end break', status: 'rejected', appliedOn: '2026-11-15' },
  { id: 'l006', employeeId: 'e009', employeeName: 'Rabia Qureshi', type: 'Medical Leave', from: '2026-11-20', to: '2026-12-05', days: 16, reason: 'Medical procedure recovery', status: 'approved', appliedOn: '2026-11-18' },
];

export const psPayroll = [
  { id: 'p001', employeeId: 'e001', name: 'Zain Ali', department: 'Engineering', basic: 185000, allowances: 25000, deductions: 18500, net: 191500, status: 'paid', month: 'November 2026', paidOn: '2026-11-30' },
  { id: 'p002', employeeId: 'e002', name: 'Sara Baig', department: 'Marketing', basic: 155000, allowances: 20000, deductions: 15500, net: 159500, status: 'paid', month: 'November 2026', paidOn: '2026-11-30' },
  { id: 'p003', employeeId: 'e003', name: 'Ahmed Raza', department: 'Finance', basic: 220000, allowances: 35000, deductions: 22000, net: 233000, status: 'paid', month: 'November 2026', paidOn: '2026-11-30' },
  { id: 'p004', employeeId: 'e004', name: 'Nida Khan', department: 'Product', basic: 145000, allowances: 18000, deductions: 14500, net: 148500, status: 'processing', month: 'November 2026', paidOn: null },
  { id: 'p005', employeeId: 'e005', name: 'Omar Sheikh', department: 'Operations', basic: 130000, allowances: 15000, deductions: 13000, net: 132000, status: 'processing', month: 'November 2026', paidOn: null },
  { id: 'p006', employeeId: 'e006', name: 'Bilal Tahir', department: 'Sales', basic: 110000, allowances: 22000, deductions: 11000, net: 121000, status: 'pending', month: 'November 2026', paidOn: null },
  { id: 'p007', employeeId: 'e008', name: 'Ali Hussain', department: 'Engineering', basic: 125000, allowances: 15000, deductions: 12500, net: 127500, status: 'paid', month: 'November 2026', paidOn: '2026-11-30' },
];

export const psJobOpenings = [
  { id: 'j001', title: 'Senior React Developer', department: 'Engineering', type: 'Full-time', location: 'Lahore / Remote', applicants: 48, stage: 'Interviewing', postedOn: '2026-11-01', status: 'active', experience: '4+ years' },
  { id: 'j002', title: 'UI/UX Designer', department: 'Product', type: 'Full-time', location: 'Lahore', applicants: 32, stage: 'Screening', postedOn: '2026-11-10', status: 'active', experience: '3+ years' },
  { id: 'j003', title: 'DevOps Engineer', department: 'Engineering', type: 'Full-time', location: 'Remote', applicants: 21, stage: 'Review', postedOn: '2026-11-15', status: 'active', experience: '5+ years' },
  { id: 'j004', title: 'Digital Marketing Specialist', department: 'Marketing', type: 'Full-time', location: 'Lahore', applicants: 56, stage: 'Offer', postedOn: '2026-10-20', status: 'active', experience: '2+ years' },
  { id: 'j005', title: 'Business Analyst', department: 'Operations', type: 'Contract', location: 'Lahore', applicants: 18, stage: 'Closed', postedOn: '2026-10-01', status: 'closed', experience: '3+ years' },
];

export const psCandidates = [
  { id: 'c001', name: 'Hassan Mehmood', jobId: 'j001', email: 'hassan.m@email.com', stage: 'Technical Interview', score: 82, appliedOn: '2026-11-05', status: 'active' },
  { id: 'c002', name: 'Ayesha Nawaz', jobId: 'j002', email: 'ayesha.n@email.com', stage: 'Portfolio Review', score: 88, appliedOn: '2026-11-12', status: 'active' },
  { id: 'c003', name: 'Kamran Javed', jobId: 'j001', email: 'kamran.j@email.com', stage: 'HR Round', score: 75, appliedOn: '2026-11-08', status: 'active' },
  { id: 'c004', name: 'Sana Zahid', jobId: 'j003', email: 'sana.z@email.com', stage: 'Screening', score: 70, appliedOn: '2026-11-18', status: 'active' },
  { id: 'c005', name: 'Faisal Mahmood', jobId: 'j004', email: 'faisal.m@email.com', stage: 'Offer Sent', score: 91, appliedOn: '2026-10-25', status: 'active' },
];

export const psPerformanceReviews = [
  { id: 'r001', employeeId: 'e001', name: 'Zain Ali', period: 'Q3 2026', overall: 92, goals: 95, skills: 90, attendance: 98, feedback: 'Exceptional leadership. Drove multiple successful projects.', status: 'completed' },
  { id: 'r002', employeeId: 'e002', name: 'Sara Baig', period: 'Q3 2026', overall: 85, goals: 88, skills: 83, attendance: 95, feedback: 'Great marketing campaigns. Room for improvement in data analytics.', status: 'completed' },
  { id: 'r003', employeeId: 'e004', name: 'Nida Khan', period: 'Q3 2026', overall: 88, goals: 90, skills: 85, attendance: 97, feedback: 'Strong product vision. Excellent stakeholder communication.', status: 'completed' },
  { id: 'r004', employeeId: 'e006', name: 'Bilal Tahir', period: 'Q3 2026', overall: 78, goals: 80, skills: 75, attendance: 90, feedback: 'Good sales numbers. Work on closing enterprise deals.', status: 'completed' },
  { id: 'r005', employeeId: 'e008', name: 'Ali Hussain', period: 'Q3 2026', overall: 90, goals: 92, skills: 88, attendance: 99, feedback: 'Excellent code quality and mentorship.', status: 'completed' },
  { id: 'r006', employeeId: 'e010', name: 'Hamza Siddiqui', period: 'Q3 2026', overall: 0, goals: 0, skills: 0, attendance: 0, feedback: '', status: 'pending' },
];

export const psShifts = [
  { id: 's1', name: 'Morning', startTime: '09:00', endTime: '17:00', employees: 92, days: 'Mon–Fri' },
  { id: 's2', name: 'Evening', startTime: '14:00', endTime: '22:00', employees: 35, days: 'Mon–Sat' },
  { id: 's3', name: 'Night', startTime: '22:00', endTime: '06:00', employees: 12, days: 'Mon–Sun' },
  { id: 's4', name: 'Flexible', startTime: '10:00', endTime: '19:00', employees: 21, days: 'Mon–Fri' },
];

export const psExpenses = [
  { id: 'x001', employeeId: 'e002', employeeName: 'Sara Baig', category: 'Travel', amount: 15000, description: 'Client meeting Karachi', submittedOn: '2026-11-20', status: 'approved' },
  { id: 'x002', employeeId: 'e001', employeeName: 'Zain Ali', category: 'Equipment', amount: 85000, description: 'MacBook Pro 14" for development', submittedOn: '2026-11-22', status: 'pending' },
  { id: 'x003', employeeId: 'e006', employeeName: 'Bilal Tahir', category: 'Entertainment', amount: 8500, description: 'Team lunch – Q4 kickoff', submittedOn: '2026-11-25', status: 'approved' },
  { id: 'x004', employeeId: 'e008', employeeName: 'Ali Hussain', category: 'Training', amount: 25000, description: 'AWS Cloud certification course', submittedOn: '2026-11-26', status: 'pending' },
  { id: 'x005', employeeId: 'e004', employeeName: 'Nida Khan', category: 'Software', amount: 12000, description: 'Figma Team Plan – annual', submittedOn: '2026-11-27', status: 'rejected' },
];

export const psDocuments = [
  { id: 'doc001', name: 'Employee Handbook 2026', category: 'Policy', uploadedBy: 'Hira Farooq', uploadedOn: '2026-01-05', size: '2.4 MB', type: 'PDF', access: 'All Employees' },
  { id: 'doc002', name: 'Remote Work Policy', category: 'Policy', uploadedBy: 'Hira Farooq', uploadedOn: '2026-03-10', size: '890 KB', type: 'PDF', access: 'All Employees' },
  { id: 'doc003', name: 'Benefits Guide 2026', category: 'Benefits', uploadedBy: 'Hira Farooq', uploadedOn: '2026-01-15', size: '1.1 MB', type: 'PDF', access: 'All Employees' },
  { id: 'doc004', name: 'Q3 Payroll Report', category: 'Finance', uploadedBy: 'Ahmed Raza', uploadedOn: '2026-10-05', size: '540 KB', type: 'XLSX', access: 'HR & Finance' },
  { id: 'doc005', name: 'Org Chart Nov 2026', category: 'Organization', uploadedBy: 'Hira Farooq', uploadedOn: '2026-11-01', size: '1.8 MB', type: 'PNG', access: 'All Employees' },
  { id: 'doc006', name: 'Performance Review Template', category: 'Performance', uploadedBy: 'Hira Farooq', uploadedOn: '2026-09-15', size: '220 KB', type: 'DOCX', access: 'Managers' },
];

export const psAnnouncements = [
  { id: 'a001', title: 'December Payroll Processing Schedule', content: 'December payroll will be processed on the 28th due to the holidays. Please submit all expense claims by December 22nd.', author: 'Hira Farooq', category: 'Payroll', date: '2026-11-28', priority: 'high', pinned: true },
  { id: 'a002', title: 'Year-End Performance Reviews Start December 1', content: 'All managers must complete performance reviews for their team members by December 15th. The online portal will open on December 1st.', author: 'Hira Farooq', category: 'Performance', date: '2026-11-25', priority: 'high', pinned: true },
  { id: 'a003', title: 'New Office Wi-Fi Network', content: 'The IT team has upgraded our office network. Connect to WVX-Office-5G using your employee credentials.', author: 'IT Team', category: 'General', date: '2026-11-22', priority: 'normal', pinned: false },
  { id: 'a004', title: 'Team Lunch – December 5th', content: 'Company-wide team lunch at Café Zouk, Liberty Market, on December 5th at 1:00 PM. Attendance is mandatory.', author: 'CEO Office', category: 'Event', date: '2026-11-20', priority: 'normal', pinned: false },
  { id: 'a005', title: 'Public Holiday – December 25th', content: 'The office will be closed on December 25th for Christmas. Employees may work from home if needed.', author: 'HR Department', category: 'Holiday', date: '2026-11-18', priority: 'normal', pinned: false },
];

export const psRoles = [
  { id: 'role1', name: 'HR Administrator', description: 'Full HRMS access', users: 2, permissions: ['all'] },
  { id: 'role2', name: 'Manager', description: 'Team management, leave approvals, performance reviews', users: 8, permissions: ['employees:read', 'leave:approve', 'performance:write', 'payroll:read'] },
  { id: 'role3', name: 'Employee', description: 'View personal info, apply for leave, submit expenses', users: 140, permissions: ['profile:write', 'leave:apply', 'expense:apply', 'documents:read'] },
  { id: 'role4', name: 'Finance Officer', description: 'Payroll and expense management', users: 3, permissions: ['payroll:all', 'expense:approve', 'reports:finance'] },
  { id: 'role5', name: 'Recruiter', description: 'Manage job postings and candidates', users: 2, permissions: ['recruitment:all'] },
];

export const psAttendanceSummary = {
  today: { present: 142, absent: 11, onLeave: 7 },
  thisWeek: { present: 710, absent: 48, onLeave: 32 },
  thisMonth: { present: 2840, absent: 192, onLeave: 128, totalWorkdays: 20 },
};

export const psDashboardStats = {
  totalEmployees: 160,
  newThisMonth: 4,
  openPositions: 4,
  pendingLeaves: 3,
  totalPayroll: 1856000,
  avgAttendance: 94.2,
  pendingExpenses: 2,
  upcomingReviews: 6,
};

export const psMonthlyHeadcount = [
  { month: 'Jun', count: 142 },
  { month: 'Jul', count: 148 },
  { month: 'Aug', count: 151 },
  { month: 'Sep', count: 154 },
  { month: 'Oct', count: 157 },
  { month: 'Nov', count: 160 },
];

export const psPayrollTrend = [
  { month: 'Jun', amount: 1720000 },
  { month: 'Jul', amount: 1748000 },
  { month: 'Aug', amount: 1780000 },
  { month: 'Sep', amount: 1800000 },
  { month: 'Oct', amount: 1835000 },
  { month: 'Nov', amount: 1856000 },
];

export const psDeptDistribution = [
  { dept: 'Engineering', count: 42 },
  { dept: 'Sales', count: 24 },
  { dept: 'Operations', count: 22 },
  { dept: 'Support', count: 19 },
  { dept: 'Product', count: 18 },
  { dept: 'Marketing', count: 15 },
  { dept: 'Finance', count: 12 },
  { dept: 'HR', count: 8 },
];

export const psLeaveTypes = [
  { id: 'lt1', name: 'Annual Leave', daysAllowed: 20, color: 'blue' },
  { id: 'lt2', name: 'Sick Leave', daysAllowed: 10, color: 'rose' },
  { id: 'lt3', name: 'Emergency Leave', daysAllowed: 5, color: 'amber' },
  { id: 'lt4', name: 'Medical Leave', daysAllowed: 30, color: 'violet' },
  { id: 'lt5', name: 'Maternity Leave', daysAllowed: 90, color: 'emerald' },
  { id: 'lt6', name: 'Paternity Leave', daysAllowed: 10, color: 'teal' },
];
