import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiBell, FiCheck, FiClock, FiSend } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { useNotifications } from "../../context/NotificationContext";

const Notifications = () => {
  const {
    notifications,
    unreadCount,
    loading,
    error,
    refresh,
    markRead,
    markAllRead,
  } = useNotifications();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            Notifications
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Application activity and updates for your account.
          </p>
        </div>
        {unreadCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            icon={<FiCheck />}
            onClick={markAllRead}
          >
            Mark all as read
          </Button>
        )}
      </div>

      {error && (
        <div className="glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          <Button size="sm" variant="secondary" onClick={refresh}>
            Try again
          </Button>
        </div>
      )}

      {loading ? (
        <div className="glass-card p-12 text-center text-slate-500">
          Loading notifications...
        </div>
      ) : notifications.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
            <FiBell className="text-slate-400 text-2xl" />
          </div>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            No application notifications yet
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            New applications and status updates will show here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification, index) => {
            const Icon = notification.icon === "application" ? FiSend : FiClock;
            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className={`glass-card p-4 flex items-start gap-4 ${
                  notification.read
                    ? "opacity-75"
                    : "border-l-4 border-l-primary-500"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0">
                  <Icon />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold text-slate-800 dark:text-slate-100">
                      {notification.title}
                    </h2>
                    {!notification.read && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                        New
                      </span>
                    )}
                    <Badge
                      color={
                        notification.status === "Rejected"
                          ? "danger"
                          : notification.status === "Interview" ||
                              notification.status === "Hired"
                            ? "success"
                            : "warning"
                      }
                    >
                      {notification.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {notification.message}
                  </p>
                  <p className="text-xs text-slate-400 mt-2">
                    {new Date(notification.date).toLocaleString()}
                  </p>
                </div>
                <Link
                  to={notification.href}
                  onClick={() => markRead(notification.id)}
                  className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline flex-shrink-0"
                >
                  View
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Notifications;
