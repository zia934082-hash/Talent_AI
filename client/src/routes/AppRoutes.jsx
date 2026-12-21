import { Routes, Route, Navigate } from "react-router-dom";

// Layouts & Guards
import DashboardLayout from "../components/layout/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

// Auth pages
import Login from "../pages/auth/login/Login";
import Register from "../pages/auth/register/Register";
import ForgotPassword from "../pages/auth/forgot-password/ForgotPassword";

// Role-specific dashboard (router)
import Dashboard from "../pages/dashboard/Dashboard";

// Shared pages
import Jobs from "../pages/jobs/Jobs";
import Matching from "../pages/matching/Matching";
import Messages from "../pages/messages/Messages";
import Settings from "../pages/settings/Settings";
import Profile from "../pages/profile/Profile";

// Recruiter pages
import Candidates from "../pages/candidates/Candidates";
import Analytics from "../pages/analytics/Analytics";

// Candidate pages
import Applications from "../pages/applications/Applications";  // ⭐ NEW

// Admin pages
import Users from "../pages/users/Users";                       // ⭐ NEW
import System from "../pages/system/System";                    // ⭐ NEW

// Error
import Unauthorized from "../pages/unauthorized/Unauthorized";

import { ROLES } from "../utils/roleConfig";

const AppRoutes = () => {
  return (
    <Routes>
      {/* ═══════════════ PUBLIC (AUTH) ROUTES ═══════════════ */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* ═══════════════ PROTECTED APP ROUTES ═══════════════ */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          {/* ─── Shared by all roles ─── */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/matching" element={<Matching />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />

          {/* ─── Candidate only ─── */}
          <Route
            element={<ProtectedRoute allowedRoles={[ROLES.CANDIDATE]} />}
          >
            <Route path="/applications" element={<Applications />} />
          </Route>

          {/* ─── Recruiter only ─── */}
          <Route
            element={<ProtectedRoute allowedRoles={[ROLES.RECRUITER]} />}
          >
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/analytics" element={<Analytics />} />
          </Route>

          {/* ─── Admin only ─── */}
          <Route
            element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}
          >
            <Route path="/users" element={<Users />} />
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/system" element={<System />} />
          </Route>

          <Route path="/unauthorized" element={<Unauthorized />} />
        </Route>
      </Route>

      {/* ═══════════════ FALLBACKS ═══════════════ */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;