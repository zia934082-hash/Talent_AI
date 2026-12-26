import { getMatchQuality } from "../../utils/matchingAlgorithm";

const colorMap = {
  emerald: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
  primary: "bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400",
  amber: "bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400",
  slate: "bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-400",
  danger: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400",
};

const MatchScoreBadge = ({ score, showLabel = true, size = "md" }) => {
  const quality = getMatchQuality(score);

  const sizeClass = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
    lg: "text-base px-3 py-1.5 font-bold",
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg font-semibold ${sizeClass} ${colorMap[quality.color]}`}
    >
      <span>{score}%</span>
      {showLabel && <span className="text-xs opacity-80">{quality.label}</span>}
    </span>
  );
};

export default MatchScoreBadge;