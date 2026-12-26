import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiUsers,
  FiTrendingUp,
  FiCheckCircle,
  FiPlus,
  FiSend,
  FiXCircle,
} from "react-icons/fi";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import RecentJobs from "../../components/dashboard/RecentJobs";
import TopCandidates from "../../components/dashboard/TopCandidates";
import BarChart from "../../components/dashboard/BarChart";
import LineChart from "../../components/dashboard/LineChart";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { apiRequest } from "../../utils/api";

const recentMonthCounts = (records) => {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    return {
      label: date.toLocaleString("en", { month: "short" }),
      year: date.getFullYear(),
      month: date.getMonth(),
      value: 0,
    };
  });
  records.forEach((record) => {
    const date = new Date(record.createdAt);
    const point = months.find((item) => item.year === date.getFullYear() && item.month === date.getMonth());
    if (point) point.value += 1;
  });
  return months.map(({ label, value }) => ({ label, value }));
};

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const { refresh: refreshNotifications } = useNotifications();
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [applications, setApplications] = useState([]);
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applicationActionError, setApplicationActionError] = useState("");
  const [updatingApplicationId, setUpdatingApplicationId] = useState(null);
  const [interviewSchedules, setInterviewSchedules] = useState({});

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest("/api/jobs"),
      apiRequest("/api/users?role=candidate"),
      apiRequest("/api/applications"),
      apiRequest("/api/users/company-managers"),
    ])
      .then(([
        { jobs: jobRecords },
        { users },
        { applications: applicationRecords },
        { managers: managerRecords },
      ]) => {
        if (!active) return;
        const ownedJobs = user?.role === "admin"
          ? jobRecords
          : jobRecords.filter((job) => String(job.postedBy?._id) === String(user?._id));
        setJobs(ownedJobs);
        setCandidates(users);
        setApplications(applicationRecords);
        setManagers(managerRecords);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user?._id, user?.role]);

  const updateApplication = async (applicationId, update) => {
    setUpdatingApplicationId(applicationId);
    setApplicationActionError("");
    try {
      const { application: updatedApplication } = await apiRequest(
        `/api/applications/${applicationId}/status`,
        {
          method: "PATCH",
          body: JSON.stringify(update),
        }
      );
      setApplications((current) =>
        current.map((application) =>
          application._id === applicationId ? updatedApplication : application
        )
      );
      refreshNotifications();
      return true;
    } catch (requestError) {
      setApplicationActionError(requestError.message);
      return false;
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  const updateInterviewSchedule = (applicationId, field, value) => {
    setInterviewSchedules((current) => ({
      ...current,
      [applicationId]: {
        ...current[applicationId],
        [field]: value,
      },
    }));
  };

  const scheduleInterview = async (applicationId) => {
    const schedule = interviewSchedules[applicationId] || {};
    if (!schedule.interviewAt) return;
    const scheduledAt = new Date(schedule.interviewAt);
    if (Number.isNaN(scheduledAt.getTime()) || scheduledAt <= new Date()) {
      setApplicationActionError("Choose a future interview date and time.");
      return;
    }

    const saved = await updateApplication(applicationId, {
      status: "Interview",
      interviewAt: scheduledAt.toISOString(),
      interviewDetails: schedule.interviewDetails || "",
    });
    if (saved) {
      setInterviewSchedules((current) => {
        const next = { ...current };
        delete next[applicationId];
        return next;
      });
    }
  };

  const applicationsToReview = applications.filter(
    (application) => application.status === "Under Review"
  );
  const interviewApplications = applications.filter(
    (application) => application.status === "Interview"
  );
  const hiredApplications = applications.filter(
    (application) => application.status === "Hired"
  );
  const averageMatch = applications.length
    ? Math.round(applications.reduce((sum, app) => sum + (app.match || 0), 0) / applications.length)
    : 0;
  const currentMonth = new Date();
  const hiresThisMonth = applications.filter((app) => {
    const date = new Date(app.updatedAt);
    return app.status === "Hired" &&
      date.getFullYear() === currentMonth.getFullYear() &&
      date.getMonth() === currentMonth.getMonth();
  }).length;
  const stats = [
    { title: "Active Jobs", value: jobs.filter((job) => job.status === "Active").length.toLocaleString(), change: 0, icon: FiBriefcase, color: "primary" },
    { title: "Total Candidates", value: candidates.length.toLocaleString(), change: 0, icon: FiUsers, color: "emerald" },
    { title: "Avg. Match Score", value: `${averageMatch}%`, change: 0, icon: FiTrendingUp, color: "purple" },
    { title: "Hires This Month", value: hiresThisMonth.toLocaleString(), change: 0, icon: FiCheckCircle, color: "amber" },
  ];

  const applicationStatuses = useMemo(() => {
    const names = ["Under Review", "Interview", "Rejected", "Hired"];
    return names.map((label) => ({
      label,
      value: applications.filter((application) => application.status === label).length,
    }));
  }, [applications]);

  const activity = useMemo(
    () =>
      applications.slice(0, 4).map((application) => ({
        icon: FiSend,
        title: `Application ${application.status.toLowerCase()}`,
        description: `${application.candidate?.name || "Candidate"} · ${application.job?.title || "Job"}`,
        time: new Date(application.updatedAt).toLocaleString(),
        bgColor: "bg-primary-50 dark:bg-primary-500/10",
        textColor: "text-primary-600 dark:text-primary-400",
      })),
    [applications]
  );

  return (
    <div className="space-y-6">
      <WelcomeBanner subtitle="Your hiring pipeline, calculated from saved jobs and applications." />
      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading && <div className="text-sm text-slate-500">Loading your records...</div>}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h3 className="font-bold text-slate-800 dark:text-slate-100">Ready to hire?</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Post a job and match it with candidate profiles in the database.
          </p>
        </div>
        <Link to="/jobs/add"><Button icon={<FiPlus />}>Post New Job</Button></Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => <StatCard key={stat.title} {...stat} delay={index * 0.1} />)}
      </div>

      <section className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Applications to review
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              New applications for your jobs appear here for review.
            </p>
          </div>
          <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
            {applicationsToReview.length} awaiting review
          </span>
        </div>

        {applicationActionError && (
          <p className="mb-4 rounded-xl bg-red-50 dark:bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
            {applicationActionError}
          </p>
        )}

        {applicationsToReview.length === 0 ? (
          <p className="rounded-xl bg-slate-50 dark:bg-dark-800 p-5 text-sm text-slate-500 dark:text-slate-400">
            No applications are waiting for review.
          </p>
        ) : (
          <div className="space-y-3">
            {applicationsToReview.map((application) => (
              <div
                key={application._id}
                className="rounded-xl border border-slate-100 dark:border-dark-700 p-4"
              >
                <div className="mb-4">
                  <Link
                    to={`/candidates/${application.candidate?._id}`}
                    className="font-semibold text-slate-800 dark:text-slate-100 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {application.candidate?.name || "Candidate"}
                  </Link>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Applied for {application.job?.title || "a job"} ·{" "}
                    {application.job?.company || ""}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {application.candidate?.title || "Candidate"} ·{" "}
                    {application.match || 0}% match · Applied{" "}
                    {new Date(application.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto_auto] gap-3 items-end">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Interview date &amp; time
                    <input
                      type="datetime-local"
                      value={interviewSchedules[application._id]?.interviewAt || ""}
                      onChange={(event) =>
                        updateInterviewSchedule(
                          application._id,
                          "interviewAt",
                          event.target.value
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-dark-700 bg-white dark:bg-dark-800 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-100"
                    />
                  </label>
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Location or meeting details (optional)
                    <input
                      type="text"
                      maxLength={1000}
                      value={
                        interviewSchedules[application._id]?.interviewDetails || ""
                      }
                      onChange={(event) =>
                        updateInterviewSchedule(
                          application._id,
                          "interviewDetails",
                          event.target.value
                        )
                      }
                      placeholder="Office address or video meeting link"
                      className="mt-1 w-full rounded-xl border border-slate-200 dark:border-dark-700 bg-white dark:bg-dark-800 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-100"
                    />
                  </label>
                  <Button
                    size="sm"
                    icon={<FiCheckCircle />}
                    disabled={
                      updatingApplicationId === application._id ||
                      !interviewSchedules[application._id]?.interviewAt
                    }
                    onClick={() => scheduleInterview(application._id)}
                  >
                    {updatingApplicationId === application._id
                      ? "Scheduling..."
                      : "Schedule interview"}
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    icon={<FiXCircle />}
                    disabled={updatingApplicationId === application._id}
                    onClick={() =>
                      updateApplication(application._id, { status: "Rejected" })
                    }
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Interview decisions
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Review the interview schedule, then mark a successful candidate as hired.
            </p>
          </div>
          <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
            {interviewApplications.length} in interview
          </span>
        </div>
        {interviewApplications.length === 0 ? (
          <p className="rounded-xl bg-slate-50 dark:bg-dark-800 p-5 text-sm text-slate-500 dark:text-slate-400">
            No applications are in the interview stage.
          </p>
        ) : (
          <div className="space-y-3">
            {interviewApplications.map((application) => (
              <div
                key={application._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-100 dark:border-dark-700 p-4"
              >
                <div>
                  <Link
                    to={`/candidates/${application.candidate?._id}`}
                    className="font-semibold text-slate-800 dark:text-slate-100 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {application.candidate?.name || "Candidate"}
                  </Link>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {application.job?.title || "Job"} · {application.job?.company || ""}
                  </p>
                  {application.interviewAt && (
                    <p className="text-xs text-primary-600 dark:text-primary-400 mt-1">
                      Scheduled: {new Date(application.interviewAt).toLocaleString()}
                      {application.interviewDetails
                        ? ` · ${application.interviewDetails}`
                        : ""}
                    </p>
                  )}
                </div>
                <Button
                  size="sm"
                  icon={<FiCheckCircle />}
                  disabled={updatingApplicationId === application._id}
                  onClick={() =>
                    updateApplication(application._id, { status: "Hired" })
                  }
                >
                  {updatingApplicationId === application._id
                    ? "Saving..."
                    : "Mark as hired"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Hired employees
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Assign each hired candidate to a verified recruiter at your company.
            </p>
          </div>
          <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
            {hiredApplications.length} hired
          </span>
        </div>
        {hiredApplications.length === 0 ? (
          <p className="rounded-xl bg-slate-50 dark:bg-dark-800 p-5 text-sm text-slate-500 dark:text-slate-400">
            Candidates marked as hired will appear here.
          </p>
        ) : (
          <div className="space-y-3">
            {hiredApplications.map((application) => (
              <div
                key={application._id}
                className="flex flex-col lg:flex-row lg:items-center gap-4 rounded-xl border border-slate-100 dark:border-dark-700 p-4"
              >
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/candidates/${application.candidate?._id}`}
                    className="font-semibold text-slate-800 dark:text-slate-100 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {application.candidate?.name || "Candidate"}
                  </Link>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {application.job?.title || "Job"} · {application.job?.company || ""}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Hired{" "}
                    {new Date(
                      application.hiredAt ||
                        application.updatedAt ||
                        application.createdAt
                    ).toLocaleDateString()}
                  </p>
                </div>
                <label className="flex flex-col gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 lg:w-64">
                  Company manager
                  <select
                    value={application.assignedManager?._id || ""}
                    disabled={
                      updatingApplicationId === application._id ||
                      managers.length === 0
                    }
                    onChange={(event) =>
                      updateApplication(application._id, {
                        assignedManager: event.target.value || null,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 dark:border-dark-700 bg-white dark:bg-dark-800 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-100 disabled:opacity-60"
                  >
                    <option value="">
                      {managers.length ? "Unassigned" : "No verified managers"}
                    </option>
                    {managers.map((manager) => (
                      <option key={manager._id} value={manager._id}>
                        {manager.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-5">Applications by Status</h2>
          <BarChart data={applicationStatuses} height={220} />
        </div>
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-5">Recent Applications</h2>
          {activity.length ? <ActivityFeed items={activity} /> : <p className="text-sm text-slate-500">No applications yet.</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2"><RecentJobs /></div>
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-5">Application Trend</h2>
          <LineChart data={recentMonthCounts(applications)} height={180} />
        </div>
      </div>
      <TopCandidates />
    </div>
  );
};

export default RecruiterDashboard;
