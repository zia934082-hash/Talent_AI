const getStrength = (password) => {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 4);
};

const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
const colors = [
  "bg-slate-200",
  "bg-red-400",
  "bg-amber-400",
  "bg-lime-500",
  "bg-emerald-500",
];

const PasswordStrength = ({ password }) => {
  if (!password) return null;
  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="flex gap-1.5 mb-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              i < strength ? colors[strength] : "bg-slate-200"
            }`}
          />
        ))}
      </div>
      <p className="text-xs font-medium text-slate-500">{labels[strength]}</p>
    </div>
  );
};

export default PasswordStrength;