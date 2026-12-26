import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

import Login from "../pages/auth/login/Login";
import Register from "../pages/auth/register/Register";
import ForgotPassword from "../pages/auth/forgot-password/ForgotPassword";

import Dashboard from "../pages/dashboard/Dashboard";

import Jobs from "../pages/jobs/Jobs";
import AddJob from "../pages/jobs/AddJob";
import ViewJob from "../pages/jobs/ViewJob";
import EditJob from "../pages/jobs/EditJob";
import Matching from "../pages/matching/Matching";
import Messages from "../pages/messages/Messages";
import Settings from "../pages/settings/SettingsTab";
import Profile from "../pages/settings/Profile";
import NotificationsTab from "../pages/settings/NotificationsTab";
import SecurityTab from "../pages/settings/SecurityTab";
import Unauthorized from "../pages/unauthorized/Unauthorized";

import Applications from "../pages/applications/Applications";
import Notifications from "../pages/notifications/Notifications";

import Candidates from "../pages/candidates/Candidates";
import ViewCandidate from "../pages/candidates/ViewCandidate";
import Analytics from "../pages/analytics/Analytics";

import Users from "../pages/users/Users";
import ChooseUserType from "../pages/users/ChooseUserType";
import AddUser from "../pages/users/AddUser";
import ViewUser from "../pages/users/ViewUser";
import EditUser from "../pages/users/EditUser";

import Recruiters from "../pages/recruiters/Recruiters";
import AddRecruiter from "../pages/recruiters/AddRecruiter";
import ViewRecruiter from "../pages/recruiters/ViewRecruiter";
import EditRecruiter from "../pages/recruiters/EditRecruiter";

import System from "../pages/system/System";

import { ROLES } from "../utils/roleConfig";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<ViewJob />} />

          <Route path="/matching" element={<Matching />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/settings/notifications" element={<NotificationsTab />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings/security" element={<SecurityTab />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route element={<ProtectedRoute allowedRoles={[ROLES.CANDIDATE]} />}>
            <Route path="/applications" element={<Applications />} />
          </Route>

          <Route
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.RECRUITER, ROLES.ADMIN]}
              />
            }
          >
            <Route path="/jobs/add" element={<AddJob />} />
            <Route path="/jobs/:id/edit" element={<EditJob />} />
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/candidates/:id" element={<ViewCandidate />} />
            <Route path="/analytics" element={<Analytics />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="/users" element={<Users />} />
            <Route path="/users/choose-type" element={<ChooseUserType />} />
            <Route path="/users/add" element={<AddUser />} />
            <Route path="/users/:id" element={<ViewUser />} />
            <Route path="/users/:id/edit" element={<EditUser />} />

            <Route path="/recruiters" element={<Recruiters />} />
            <Route path="/recruiters/add" element={<AddRecruiter />} />
            <Route path="/recruiters/:id" element={<ViewRecruiter />} />
            <Route path="/recruiters/:id/edit" element={<EditRecruiter />} />

            <Route path="/system" element={<System />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;