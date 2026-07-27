import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Sidebar from '../components/layout/Sidebar.jsx';
import Topbar from '../components/layout/Topbar.jsx';
import { memberNavLinks, memberNotifications, memberProfile } from '../data/data.js';

// Page title + subtitle keyed by route, shown in the Topbar.
const PAGE_META = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Your membership at a glance' },
  '/dashboard/profile': { title: 'My Profile', subtitle: 'View and edit your details' },
  '/dashboard/subscription': { title: 'My Subscription', subtitle: 'Plan, validity and history' },
  '/dashboard/payments': { title: 'Payments', subtitle: 'Your payment history and invoices' },
  '/dashboard/attendance': { title: 'Attendance', subtitle: 'Your gym check-in log' },
  '/dashboard/qr-code': { title: 'My QR Code', subtitle: 'Scan this at reception to check in' },
  '/dashboard/notifications': { title: 'Notifications', subtitle: 'Alerts and reminders' },
  '/dashboard/change-password': { title: 'Change Password', subtitle: 'Keep your account secure' },
};

// Member dashboard shell — Sidebar + Topbar + routed page content.
function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  const meta = PAGE_META[pathname] ?? { title: 'Dashboard', subtitle: '' };
  const unreadCount = memberNotifications.filter((note) => !note.read).length;

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar
        links={memberNavLinks}
        roleLabel="Member Area"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Content column — offset by the fixed sidebar on desktop */}
      <div className="lg:pl-72">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          user={memberProfile}
          unreadCount={unreadCount}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
