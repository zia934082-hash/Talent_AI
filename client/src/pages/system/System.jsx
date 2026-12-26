import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiServer, FiDatabase, FiCheckCircle } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import { apiRequest } from "../../utils/api";

const System = () => {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/api/health")
      .then((result) => {
        if (active) setHealth(result);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const connected = health?.databaseConnected === true;
  const services = [
    { name: "API Server", icon: FiServer, status: health ? "Operational" : "Unavailable" },
    { name: "MongoDB", icon: FiDatabase, status: connected ? "Connected" : "Unavailable" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          System Health
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Live API and MongoDB connectivity
        </p>
      </div>

      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Services
          </h2>
          <Badge color={connected ? "success" : "danger"}>
            <FiCheckCircle className="mr-1" />
            {connected ? "Connected" : "Unavailable"}
          </Badge>
        </div>
        <div className="space-y-3">
          {services.map(({ name, icon: Icon, status }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-dark-800"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                status === "Unavailable"
                  ? "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400"
                  : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
              }`}>
                <Icon className="text-xl" />
              </div>
              <p className="flex-1 font-semibold text-slate-800 dark:text-slate-100">{name}</p>
              <span className={`text-sm font-semibold ${
                status === "Unavailable" ? "text-red-600" : "text-emerald-600"
              }`}>
                {status}
              </span>
            </motion.div>
          ))}
        </div>
        {health?.timestamp && (
          <p className="mt-4 text-xs text-slate-400">
            Last checked {new Date(health.timestamp).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default System;
