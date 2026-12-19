const colors = {
  success: "bg-emerald-50 text-emerald-600 border-emerald-200",
  warning: "bg-amber-50 text-amber-600 border-amber-200",
  danger: "bg-red-50 text-red-600 border-red-200",
  info: "bg-blue-50 text-blue-600 border-blue-200",
  primary: "bg-primary-50 text-primary-600 border-primary-200",
  purple: "bg-purple-50 text-purple-600 border-purple-200",
};

const Badge = ({ children, color = "primary", className = "" }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold
                  border ${colors[color]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;