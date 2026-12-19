const variants = {
  primary:
    "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-glow hover:shadow-lg hover:from-primary-600 hover:to-primary-700",
  secondary:
    "bg-slate-100 text-slate-700 hover:bg-slate-200",
  outline:
    "border-2 border-primary-500 text-primary-600 hover:bg-primary-50",
  ghost: "text-slate-600 hover:bg-slate-100",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  ...props
}) => {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold
                  transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0
                  ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;