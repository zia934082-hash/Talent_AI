import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import { apiRequest } from "../utils/api";
import { ROLES } from "../utils/roleConfig";

const NotificationContext = createContext(null);

const readStorageKey = (userId) => `talent-ai:read-notifications:${userId}`;

const readIdsForUser = (userId) => {
  const saved = window.localStorage.getItem(readStorageKey(userId));
  if (!saved) return [];
  const ids = JSON.parse(saved);
  return Array.isArray(ids) ? ids : [];
};

const createNotifications = (applications, role, userId) =>
  applications.map((application) => {
    const candidateId =
      typeof application.candidate === "object"
        ? application.candidate?._id
        : application.candidate;
    const candidateName =
      typeof application.candidate === "object"
        ? application.candidate?.name
        : "";
    const jobTitle = application.job?.title || "a job";
    const jobCompany = application.job?.company || "";
    const interviewMessage =
      role === ROLES.CANDIDATE &&
      application.status === "Interview" &&
      application.interviewAt
        ? ` Interview scheduled for ${new Date(application.interviewAt).toLocaleString()}.${
            application.interviewDetails
              ? ` Details: ${application.interviewDetails}`
              : ""
          }`
        : "";
    const candidateView = role !== ROLES.CANDIDATE;
    const assignedToCurrentRecruiter =
      role === ROLES.RECRUITER &&
      application.assignedManager?._id === userId;
    const date =
      role === ROLES.CANDIDATE
        ? application.statusUpdatedAt ||
          (application.status === "Hired" ? application.hiredAt : null) ||
          application.createdAt
        : assignedToCurrentRecruiter
          ? application.managerAssignedAt ||
            application.hiredAt ||
            application.updatedAt
        : application.createdAt;

    return {
      id:
        role === ROLES.CANDIDATE
          ? `${application._id}:${application.status}:${date}`
          : assignedToCurrentRecruiter
            ? `${application._id}:employee-assignment:${date}`
            : `${application._id}:application`,
      title: candidateView
        ? assignedToCurrentRecruiter
          ? "Employee assigned"
          : "New job application"
        : "Application update",
      message: candidateView
        ? assignedToCurrentRecruiter
          ? `${candidateName || "A candidate"} was assigned to you for ${jobTitle}${jobCompany ? ` at ${jobCompany}` : ""}.`
          : `${candidateName || "A candidate"} applied for ${jobTitle}${jobCompany ? ` at ${jobCompany}` : ""}.`
        : `Your application for ${jobTitle}${jobCompany ? ` at ${jobCompany}` : ""} is ${application.status}.${interviewMessage}`,
      status: application.status,
      date,
      href: candidateView && candidateId ? `/candidates/${candidateId}` : "/applications",
      icon: candidateView ? "application" : "status",
    };
  });

export const NotificationProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const [snapshot, setSnapshot] = useState({
    userId: null,
    applications: [],
    error: "",
  });
  const [readState, setReadState] = useState({ userId: null, ids: [] });

  const refresh = useCallback(async () => {
    if (!user || authLoading) return;
    try {
      const path =
        user.role === ROLES.CANDIDATE
          ? "/api/applications/my"
          : "/api/applications";
      const { applications } = await apiRequest(path);
      setSnapshot({ userId: user._id, applications, error: "" });
      setReadState({ userId: user._id, ids: readIdsForUser(user._id) });
    } catch (error) {
      setSnapshot({
        userId: user._id,
        applications: [],
        error: error.message,
      });
    }
  }, [authLoading, user]);

  useEffect(() => {
    if (!user || authLoading) return undefined;
    const initialRefresh = window.setTimeout(refresh, 0);
    const intervalId = window.setInterval(refresh, 30000);
    return () => {
      window.clearTimeout(initialRefresh);
      window.clearInterval(intervalId);
    };
  }, [authLoading, refresh, user]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (!user || event.key !== readStorageKey(user._id)) return;
      setReadState({ userId: user._id, ids: readIdsForUser(user._id) });
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [user]);

  const readIds = useMemo(
    () => (readState.userId === user?._id ? readState.ids : []),
    [readState, user?._id]
  );
  const notifications = useMemo(() => {
    if (!user || snapshot.userId !== user._id) return [];
    return createNotifications(snapshot.applications, user.role, user._id)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .map((notification) => ({
        ...notification,
        read: readIds.includes(notification.id),
      }));
  }, [readIds, snapshot, user]);
  const unreadCount = notifications.filter(
    (notification) => !readIds.includes(notification.id)
  ).length;

  const markRead = useCallback(
    (notificationId) => {
      if (!user) return;
      const ids = [...new Set([...readIds, notificationId])];
      window.localStorage.setItem(readStorageKey(user._id), JSON.stringify(ids));
      setReadState({ userId: user._id, ids });
    },
    [readIds, user]
  );

  const markAllRead = useCallback(() => {
    if (!user) return;
    const ids = notifications.map((notification) => notification.id);
    window.localStorage.setItem(readStorageKey(user._id), JSON.stringify(ids));
    setReadState({ userId: user._id, ids });
  }, [notifications, user]);

  const error =
    snapshot.userId === user?._id ? snapshot.error : "";
  const loading =
    Boolean(user && !authLoading && snapshot.userId !== user._id);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        loading,
        error,
        refresh,
        markRead,
        markAllRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }
  return context;
};
