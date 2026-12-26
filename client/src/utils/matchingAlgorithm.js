// ═══════════════════════════════════════════════════════════════
// AI Matching Algorithm
// Scores a candidate against a job on 5 weighted factors
// Total score = 0-100
// ═══════════════════════════════════════════════════════════════

// Weights — must sum to 1.0
const WEIGHTS = {
  skills: 0.45,      // Most important — 45%
  experience: 0.20,  // Years of experience — 20%
  education: 0.10,   // Education match — 10%
  location: 0.15,    // Location fit — 15%
  salary: 0.10,      // Salary expectations — 10%
};

/**
 * Calculate skills match score (0-100)
 * Uses Jaccard similarity + partial matches
 */
export const scoreSkills = (candidateSkills = [], jobSkills = []) => {
  if (!jobSkills.length) return 0;
  if (!candidateSkills.length) return 0;

  const cSkills = candidateSkills.map((s) => s.toLowerCase().trim());
  const jSkills = jobSkills.map((s) => s.toLowerCase().trim());

  // Exact matches
  const exactMatches = jSkills.filter((s) => cSkills.includes(s));

  // Partial matches — e.g. "react" matches "react.js" or "reactjs"
  const partialMatches = jSkills.filter(
    (jSkill) =>
      !exactMatches.includes(jSkill) &&
      cSkills.some(
        (cSkill) =>
          cSkill.includes(jSkill) || jSkill.includes(cSkill)
      )
  );

  // Weighted score
  const exactScore = exactMatches.length;
  const partialScore = partialMatches.length * 0.7;

  const rawScore = (exactScore + partialScore) / jSkills.length;
  return Math.round(Math.min(rawScore * 100, 100));
};

/**
 * Calculate experience match score (0-100)
 * Ideal when candidate experience >= required
 */
export const scoreExperience = (candidateYears = 0, requiredYears = 2) => {
  const cYears = parseFloat(candidateYears) || 0;
  const rYears = parseFloat(requiredYears) || 2;

  if (cYears >= rYears) {
    // Meets or exceeds — 100% (cap overqualification at 100)
    return 100;
  }

  // Below requirement — scale linearly
  // e.g. 1 year out of 2 required = 50%
  return Math.round((cYears / rYears) * 100);
};

/**
 * Calculate education match score (0-100)
 * Uses education tier hierarchy
 */
const EDUCATION_TIERS = {
  "high school": 1,
  "associate degree": 2,
  "bs computer science": 3,
  "bs software engineering": 3,
  "bs information technology": 3,
  "bs electrical engineering": 3,
  "ms computer science": 4,
  "ms software engineering": 4,
  "mba": 4,
  "phd": 5,
  "other": 2,
};

export const scoreEducation = (
  candidateEducation = "",
  requiredEducation = "BS Computer Science"
) => {
  const cTier = EDUCATION_TIERS[candidateEducation?.toLowerCase()] || 0;
  const rTier = EDUCATION_TIERS[requiredEducation?.toLowerCase()] || 3;

  if (cTier === 0) return 50; // No education info → neutral
  if (cTier >= rTier) return 100;
  return Math.round((cTier / rTier) * 100);
};

/**
 * Calculate location match score (0-100)
 */
export const scoreLocation = (candidateLocation = "", jobLocation = "") => {
  if (!candidateLocation || !jobLocation) return 70; // Unknown → neutral-ish

  const c = candidateLocation.toLowerCase();
  const j = jobLocation.toLowerCase();

  // Remote jobs are widely accessible
  if (j === "remote") return 95;

  // Exact match
  if (c === j) return 100;

  // Same city
  const cCity = c.split(",")[0].trim();
  const jCity = j.split(",")[0].trim();
  if (cCity === jCity) return 90;

  // Same country (last part)
  const cCountry = c.split(",").pop().trim();
  const jCountry = j.split(",").pop().trim();
  if (cCountry === jCountry) return 70;

  // Different country
  return 40;
};

/**
 * Calculate salary match score (0-100)
 * Compares candidate's expected salary vs job's offered range
 */
export const scoreSalary = (
  candidateSalary = "",
  jobSalary = "",
  candidatePeriod = "monthly"
) => {
  if (!candidateSalary || !jobSalary) return 75; // Unknown → neutral

  // Extract numbers from job salary string like "$80k - $120k"
  const jobNumbers = jobSalary.match(/\d+/g);
  if (!jobNumbers) return 75;

  // Convert "k" suffix — $80k = 80
  const jobMax = parseInt(jobNumbers[jobNumbers.length - 1], 10);

  // Candidate salary — normalize to same units
  let candNum = parseFloat(candidateSalary.replace(/[^\d.]/g, ""));
  if (isNaN(candNum)) return 75;

  // If candidate expects monthly, convert to yearly-ish for comparison
  if (candidatePeriod === "monthly" && candNum < 1000) {
    candNum = candNum * 12;
  }

  // Convert to k format for comparison
  if (candNum > 1000) candNum = candNum / 1000;

  // Candidate expects ≤ job max → great match
  if (candNum <= jobMax) return 100;
  // Within 20% above → still good
  if (candNum <= jobMax * 1.2) return 80;
  // 20-40% above → moderate
  if (candNum <= jobMax * 1.4) return 60;
  // Too expensive
  return 30;
};

/**
 * MAIN FUNCTION — Calculate overall match score
 * Returns 0-100 overall + detailed breakdown
 */
export const calculateMatchScore = (candidate, job) => {
  const breakdown = {
    skills: scoreSkills(candidate.skills, job.skills),
    experience: scoreExperience(candidate.experience, job.requiredExperience || 2),
    education: scoreEducation(candidate.education, job.requiredEducation),
    location: scoreLocation(candidate.location, job.location),
    salary: scoreSalary(
      candidate.expectedSalary,
      job.salary,
      candidate.salaryPeriod
    ),
  };

  // Weighted sum
  const total = Math.round(
    breakdown.skills * WEIGHTS.skills +
      breakdown.experience * WEIGHTS.experience +
      breakdown.education * WEIGHTS.education +
      breakdown.location * WEIGHTS.location +
      breakdown.salary * WEIGHTS.salary
  );

  return {
    total,
    breakdown,
    weights: WEIGHTS,
  };
};

/**
 * Rank candidates for a job — highest score first
 */
export const rankCandidatesForJob = (candidates, job) => {
  return candidates
    .map((candidate) => ({
      candidate,
      match: calculateMatchScore(candidate, job),
    }))
    .sort((a, b) => b.match.total - a.match.total);
};

/**
 * Rank jobs for a candidate — highest score first
 */
export const rankJobsForCandidate = (jobs, candidate) => {
  return jobs
    .map((job) => ({
      job,
      match: calculateMatchScore(candidate, job),
    }))
    .sort((a, b) => b.match.total - a.match.total);
};

/**
 * Get match quality label + color
 */
export const getMatchQuality = (score) => {
  if (score >= 90) return { label: "Excellent", color: "emerald" };
  if (score >= 75) return { label: "Strong", color: "primary" };
  if (score >= 60) return { label: "Good", color: "amber" };
  if (score >= 40) return { label: "Fair", color: "slate" };
  return { label: "Low", color: "danger" };
};