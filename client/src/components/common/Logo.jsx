// Reusable logo component — use everywhere (sidebar, login, navbar, favicon, etc.)
// Falls back to a letter "T" if logo.png is missing.
const Logo = ({ size = "md", className = "" }) => {
  const sizes = {
    xs: "w-7 h-7 p-0.5 rounded-lg",
    sm: "w-8 h-8 p-0.5 rounded-lg",
    md: "w-9 h-9 p-1 rounded-xl",
    lg: "w-11 h-11 p-1 rounded-xl",
    xl: "w-14 h-14 p-1.5 rounded-2xl",
  };

  return (
    <div
      className={`${sizes[size]} bg-gradient-to-br from-primary-500 to-primary-700 
                  flex items-center justify-center shadow-glow overflow-hidden 
                  flex-shrink-0 ${className}`}
    >
      <img
        src="/logo.png"
        alt="TalentAI Logo"
        className="w-full h-full object-contain"
        onError={(e) => {
          // Fallback → show letter "T"
          e.target.style.display = "none";
          e.target.parentElement.innerHTML =
            '<span class="text-white font-bold text-base">T</span>';
        }}
      />
    </div>
  );
};

export default Logo;