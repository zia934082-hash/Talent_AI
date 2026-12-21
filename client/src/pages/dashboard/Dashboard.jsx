import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../utils/roleConfig";
import CandidateDashboard from "./CandidateDashboard";
import RecruiterDashboard from "./RecruiterDashboard";
import AdminDashboard from "./AdminDashboard";

/**
 * Role router for the dashboard.
 * Picks which dashboard component to render based on the user's role.
 */
const Dashboard = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case ROLES.CANDIDATE:
      return <CandidateDashboard />;
    case ROLES.RECRUITER:
      return <RecruiterDashboard />;
    case ROLES.ADMIN:
      return <AdminDashboard />;
    default:
      return <CandidateDashboard />;
  }
};

export default Dashboard;