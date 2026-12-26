import { motion } from "framer-motion";
import { FiUser, FiBriefcase, FiShield, FiCheck } from "react-icons/fi";
import { ROLES, ROLE_META } from "../../utils/roleConfig";

const icons = {
  [ROLES.CANDIDATE]: FiUser,
  [ROLES.RECRUITER]: FiBriefcase,
  [ROLES.ADMIN]: FiShield,
};

const RoleSelector = ({ value, onChange, allowedRoles = Object.keys(ROLE_META) }) => {
  const roles = Object.entries(ROLE_META).filter(([role]) =>
    allowedRoles.includes(role)
  );
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-3">
        I am a...
      </label>
      <div className={`grid ${roles.length === 2 ? "grid-cols-2" : "grid-cols-3"} gap-3`}>
        {roles.map(([roleKey, meta]) => {
          const Icon = icons[roleKey];
          const isActive = value === roleKey;

          return (
            <motion.button
              key={roleKey}
              type="button"
              onClick={() => onChange(roleKey)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className={`relative flex flex-col items-center gap-2 p-3 rounded-xl border-2 
                          transition-all duration-300 text-center
                          ${
                            isActive
                              ? `${meta.borderColor} ${meta.bgColor} shadow-md`
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
            >
              {isActive && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary-600 
                             flex items-center justify-center shadow"
                >
                  <FiCheck className="text-white text-xs" />
                </motion.div>
              )}
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center
                            ${
                              isActive
                                ? `bg-gradient-to-br ${meta.color} text-white`
                                : "bg-slate-100 text-slate-500"
                            }`}
              >
                <Icon className="text-lg" />
              </div>
              <span
                className={`text-xs font-semibold ${
                  isActive ? meta.textColor : "text-slate-600"
                }`}
              >
                {meta.label}
              </span>
            </motion.button>
          );
        })}
      </div>
      {value && (
        <p className="text-xs text-slate-500 mt-2.5 text-center">
          {ROLE_META[value].description}
        </p>
      )}
    </div>
  );
};

export default RoleSelector;