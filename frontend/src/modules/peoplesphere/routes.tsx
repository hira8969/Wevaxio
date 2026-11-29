import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy-load all HRMS pages for optimal code splitting
const HRMSDashboardPage = lazy(() =>
  import('./pages/HRMSDashboardPage').then(m => ({ default: m.HRMSDashboardPage }))
);
const EmployeeManagementPage = lazy(() =>
  import('./pages/EmployeeManagementPage').then(m => ({ default: m.EmployeeManagementPage }))
);
const EmployeeProfilePage = lazy(() =>
  import('./pages/EmployeeProfilePage').then(m => ({ default: m.EmployeeProfilePage }))
);
const DepartmentManagementPage = lazy(() =>
  import('./pages/DepartmentManagementPage').then(m => ({ default: m.DepartmentManagementPage }))
);
const AttendanceManagementPage = lazy(() =>
  import('./pages/AttendanceManagementPage').then(m => ({ default: m.AttendanceManagementPage }))
);
const LeaveManagementPage = lazy(() =>
  import('./pages/LeaveManagementPage').then(m => ({ default: m.LeaveManagementPage }))
);
const PayrollManagementPage = lazy(() =>
  import('./pages/PayrollManagementPage').then(m => ({ default: m.PayrollManagementPage }))
);
const RecruitmentManagementPage = lazy(() =>
  import('./pages/RecruitmentManagementPage').then(m => ({ default: m.RecruitmentManagementPage }))
);
const PerformanceManagementPage = lazy(() =>
  import('./pages/PerformanceManagementPage').then(m => ({ default: m.PerformanceManagementPage }))
);
const ShiftManagementPage = lazy(() =>
  import('./pages/ShiftManagementPage').then(m => ({ default: m.ShiftManagementPage }))
);
const ExpenseManagementPage = lazy(() =>
  import('./pages/ExpenseManagementPage').then(m => ({ default: m.ExpenseManagementPage }))
);
const DocumentManagementPage = lazy(() =>
  import('./pages/DocumentManagementPage').then(m => ({ default: m.DocumentManagementPage }))
);
const AnnouncementsPage = lazy(() =>
  import('./pages/AnnouncementsPage').then(m => ({ default: m.AnnouncementsPage }))
);
const ReportsAnalyticsPage = lazy(() =>
  import('./pages/ReportsAnalyticsPage').then(m => ({ default: m.ReportsAnalyticsPage }))
);
const RolesPermissionsPage = lazy(() =>
  import('./pages/RolesPermissionsPage').then(m => ({ default: m.RolesPermissionsPage }))
);
const HRMSSettingsPage = lazy(() =>
  import('./pages/HRMSSettingsPage').then(m => ({ default: m.HRMSSettingsPage }))
);

function PSLoading() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f8fafc',
      flexDirection: 'column',
      gap: '0.75rem',
    }}>
      <div style={{
        width: 40, height: 40,
        background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
        borderRadius: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontWeight: 700, fontSize: 14,
      }}>PS</div>
      <div style={{ fontSize: 13, color: '#64748b' }}>Loading PeopleSphere…</div>
    </div>
  );
}

/**
 * PeopleSphere HRMS Route Definitions
 * All routes are mounted under /peoplesphere/* by the parent App.tsx
 * No conflict with any existing Wevaxio routes.
 */
export function PeopleSphereRoutes() {
  return (
    <Suspense fallback={<PSLoading />}>
      <Routes>
        <Route index element={<HRMSDashboardPage />} />
        <Route path="employees" element={<EmployeeManagementPage />} />
        <Route path="employees/:id" element={<EmployeeProfilePage />} />
        <Route path="departments" element={<DepartmentManagementPage />} />
        <Route path="attendance" element={<AttendanceManagementPage />} />
        <Route path="leave" element={<LeaveManagementPage />} />
        <Route path="payroll" element={<PayrollManagementPage />} />
        <Route path="recruitment" element={<RecruitmentManagementPage />} />
        <Route path="performance" element={<PerformanceManagementPage />} />
        <Route path="shifts" element={<ShiftManagementPage />} />
        <Route path="expenses" element={<ExpenseManagementPage />} />
        <Route path="documents" element={<DocumentManagementPage />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="reports" element={<ReportsAnalyticsPage />} />
        <Route path="roles" element={<RolesPermissionsPage />} />
        <Route path="settings" element={<HRMSSettingsPage />} />
      </Routes>
    </Suspense>
  );
}
