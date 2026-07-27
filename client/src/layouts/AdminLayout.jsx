import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Sidebar from '../components/layout/Sidebar.jsx';
import Topbar from '../components/layout/Topbar.jsx';
import { adminNavLinks, adminProfile } from '../data/data.js';

// Page title + subtitle keyed by route, shown in the Topbar.
const PAGE_META = {
  '/admin': { title: 'Overview', subtitle: 'Everything happening at Iron Fitness' },
  '/admin/members': { title: 'Members', subtitle: 'Search, filter and manage members' },
  '/admin/trainers': { title: 'Trainers', subtitle: 'Manage your coaching team' },
  '/admin/plans': { title: 'Manage Plans', subtitle: 'Membership plans and pricing' },
  '/admin/subscriptions': { title: 'Subscriptions', subtitle: 'Assign, renew and cancel plans' },
  '/admin/payments': { title: 'Payments', subtitle: 'All transactions and refunds' },
  '/admin/invoices': { title: 'Invoices', subtitle: 'Generated invoices' },
  '/admin/attendance': { title: 'Attendance', subtitle: 'Today’s check-ins' },
  '/admin/scan': { title: 'Scan Check-in', subtitle: 'Reception QR scanner' },
  '/admin/messages': { title: 'Messages', subtitle: 'Contact-form enquiries' },
  '/admin/reports': { title: 'Reports', subtitle: 'Revenue and growth insights' },
  '/admin/settings': { title: 'Settings', subtitle: 'Gym configuration' },
};

// Dropdown items for the admin Topbar user menu.
const ADMIN_MENU = [
  { to: '/admin/settings', icon: 'settings', label: 'Settings' },
  { to: '/admin', icon: 'dashboard', label: 'Overview' },
  { to: '/login', icon: 'logout', label: 'Log Out', danger: true },
];

// Admin dashboard shell — Sidebar + Topbar + routed page content.
function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  const meta = PAGE_META[pathname] ?? { title: 'Admin', subtitle: '' };

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar
        links={adminNavLinks}
        roleLabel="Admin Panel"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Content column — offset by the fixed sidebar on desktop */}
      <div className="lg:pl-72">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          user={adminProfile}
          roleLabel={adminProfile.role}
          menuItems={ADMIN_MENU}
          notificationsTo="/admin/messages"
          unreadCount={2}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
