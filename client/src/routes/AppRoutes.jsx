import { Route, Routes } from 'react-router-dom';

import PublicLayout from '../layouts/PublicLayout.jsx';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';

// Design showcase (entry point)
import DesignShowcase from '../pages/showcase/DesignShowcase.jsx';
import NavbarPreview from '../pages/showcase/NavbarPreview.jsx';
import FooterPreview from '../pages/showcase/FooterPreview.jsx';

// Public pages
import Home from '../pages/public/Home.jsx';
import About from '../pages/public/About.jsx';
import Trainers from '../pages/public/Trainers.jsx';
import TrainerDetail from '../pages/public/TrainerDetail.jsx';
import Classes from '../pages/public/Classes.jsx';
import Plans from '../pages/public/Plans.jsx';
import Gallery from '../pages/public/Gallery.jsx';
import Contact from '../pages/public/Contact.jsx';
import NotFound from '../pages/public/NotFound.jsx';

// Auth pages
import Login from '../pages/auth/Login.jsx';
import Register from '../pages/auth/Register.jsx';
import ForgotPassword from '../pages/auth/ForgotPassword.jsx';
import ResetPassword from '../pages/auth/ResetPassword.jsx';

// Member dashboard pages
import DashboardHome from '../pages/customer/DashboardHome.jsx';
import Profile from '../pages/customer/Profile.jsx';
import MySubscription from '../pages/customer/MySubscription.jsx';
import MyPayments from '../pages/customer/MyPayments.jsx';
import MyAttendance from '../pages/customer/MyAttendance.jsx';
import MyQrCode from '../pages/customer/MyQrCode.jsx';
import Notifications from '../pages/customer/Notifications.jsx';
import ChangePassword from '../pages/customer/ChangePassword.jsx';

// Admin dashboard pages
import AdminHome from '../pages/admin/AdminHome.jsx';
import Members from '../pages/admin/Members.jsx';
import AdminTrainers from '../pages/admin/Trainers.jsx';
import ManagePlans from '../pages/admin/ManagePlans.jsx';
import Subscriptions from '../pages/admin/Subscriptions.jsx';
import Payments from '../pages/admin/Payments.jsx';
import Invoices from '../pages/admin/Invoices.jsx';
import Attendance from '../pages/admin/Attendance.jsx';
import ScanPage from '../pages/admin/ScanPage.jsx';
import Messages from '../pages/admin/Messages.jsx';
import Reports from '../pages/admin/Reports.jsx';
import Settings from '../pages/admin/Settings.jsx';

function AppRoutes() {
  return (
    <Routes>
      {/* Design Showcase — first screen when the app runs */}
      <Route path="/" element={<DesignShowcase />} />
      <Route path="/showcase/:section" element={<DesignShowcase />} />

      {/* Shared layout component previews */}
      <Route path="/navbar" element={<NavbarPreview />} />
      <Route path="/footer" element={<FooterPreview />} />

      {/* Public website — Navbar + Footer wrapper */}
      <Route element={<PublicLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/trainers/:id" element={<TrainerDetail />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Member dashboard — Sidebar + Topbar wrapper */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardHome />} />
        <Route path="/dashboard/profile" element={<Profile />} />
        <Route path="/dashboard/subscription" element={<MySubscription />} />
        <Route path="/dashboard/payments" element={<MyPayments />} />
        <Route path="/dashboard/attendance" element={<MyAttendance />} />
        <Route path="/dashboard/qr-code" element={<MyQrCode />} />
        <Route path="/dashboard/notifications" element={<Notifications />} />
        <Route path="/dashboard/change-password" element={<ChangePassword />} />
      </Route>

      {/* Admin dashboard — Sidebar + Topbar wrapper */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/members" element={<Members />} />
        <Route path="/admin/trainers" element={<AdminTrainers />} />
        <Route path="/admin/plans" element={<ManagePlans />} />
        <Route path="/admin/subscriptions" element={<Subscriptions />} />
        <Route path="/admin/payments" element={<Payments />} />
        <Route path="/admin/invoices" element={<Invoices />} />
        <Route path="/admin/attendance" element={<Attendance />} />
        <Route path="/admin/scan" element={<ScanPage />} />
        <Route path="/admin/messages" element={<Messages />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="/admin/settings" element={<Settings />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
