import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiDollarSign,
  FiExternalLink,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiUser,
} from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const ViewCandidate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profileResult, setProfileResult] = useState(null);
  const loading = profileResult?.id !== id;
  const candidate = loading ? null : profileResult?.candidate;
  const error = loading ? "" : profileResult?.error || "";

  useEffect(() => {
    let active = true;
    apiRequest(`/api/users/${id}`)
      .then(({ user }) => {
        if (!active) return;
        if (user.role !== "candidate") {
          setProfileResult({
            id,
            candidate: null,
            error: "This profile is not a candidate account.",
          });
          return;
        }
        setProfileResult({
          id,
          candidate: {
            ...user,
            joined: user.createdAt
              ? new Date(user.createdAt).toLocaleDateString()
              : "—",
          },
          error: "",
        });
      })
      .catch((requestError) => {
        if (active) {
          setProfileResult({ id, candidate: null, error: requestError.message });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="glass-card p-12 text-center">Loading candidate profile...</div>;
  }

  if (!candidate) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
          <FiUser className="text-slate-400 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Candidate profile unavailable
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {error || "This candidate may have been removed."}
        </p>
        <Button icon={<FiArrowLeft />} onClick={() => navigate("/candidates")}>
          Back to Candidates
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-5xl mx-auto space-y-6"
    >
      <button
        onClick={() => navigate("/candidates")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors"
      >
        <FiArrowLeft />
        Back to Candidates
      </button>

      <section className="glass-card overflow-hidden">
        <div className="h-36 bg-gradient-to-br from-primary-500 via-primary-600 to-indigo-700 relative">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        </div>
        <div className="p-6 -mt-14 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="ring-4 ring-white dark:ring-dark-800 rounded-full">
              <Avatar name={candidate.name} size="xl" />
            </div>
            <div className="flex-1 min-w-0 pb-1">
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {candidate.name}
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                {candidate.title || "Candidate"}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge color="primary">Candidate</Badge>
                {candidate.experience && (
                  <Badge color="emerald">{candidate.experience} experience</Badge>
                )}
              </div>
            </div>
            <Button
              variant="secondary"
              icon={<FiSend />}
              onClick={() => navigate("/messages")}
            >
              Message
            </Button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="glass-card p-6">
            <SectionHeading icon={FiUser} title="About" />
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300 whitespace-pre-line">
              {candidate.bio || "This candidate has not added a bio yet."}
            </p>
          </section>

          <section className="glass-card p-6">
            <SectionHeading icon={FiBriefcase} title="Professional profile" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <InfoCard icon={FiBriefcase} label="Current title" value={candidate.title} />
              <InfoCard icon={FiAward} label="Experience" value={candidate.experience ? `${candidate.experience} years` : ""} />
              <InfoCard icon={FiBookOpen} label="Education" value={candidate.education} />
              <InfoCard icon={FiMapPin} label="Location" value={candidate.location} />
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                Skills
              </p>
              {candidate.skills?.length ? (
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill) => (
                    <Badge key={skill} color="primary">{skill}</Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No skills have been added yet.
                </p>
              )}
            </div>
          </section>

          <section className="glass-card p-6">
            <SectionHeading icon={FiDollarSign} title="Job preferences" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <InfoCard
                icon={FiDollarSign}
                label="Expected salary"
                value={
                  candidate.expectedSalary
                    ? `${candidate.expectedSalary} (${candidate.salaryPeriod || "monthly"})`
                    : ""
                }
              />
              <InfoCard
                icon={FiCalendar}
                label="Member since"
                value={candidate.joined}
              />
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="glass-card p-6">
            <SectionHeading icon={FiSend} title="Contact" />
            <div className="space-y-3">
              <ContactLink
                icon={FiMail}
                label="Email"
                value={candidate.email}
                href={candidate.email ? `mailto:${candidate.email}` : ""}
              />
              <ContactLink
                icon={FiPhone}
                label="Phone"
                value={candidate.phone}
                href={candidate.phone ? `tel:${candidate.phone}` : ""}
              />
              <ContactLink
                icon={FiGlobe}
                label="Portfolio"
                value={candidate.portfolioUrl}
                href={candidate.portfolioUrl}
                external
              />
            </div>
          </section>

          <section className="glass-card p-6">
            <SectionHeading icon={FiExternalLink} title="Profile actions" />
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Contact the candidate to discuss a role that matches their experience.
            </p>
            <Button
              className="w-full"
              icon={<FiSend />}
              onClick={() => navigate("/messages")}
            >
              Send a message
            </Button>
            <Link
              to="/candidates"
              className="block text-center text-sm font-semibold text-primary-600 dark:text-primary-400 mt-4"
            >
              Browse other candidates
            </Link>
          </section>
        </aside>
      </div>
    </motion.div>
  );
};

const SectionHeading = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-2 mb-5">
    <Icon className="text-primary-600 text-lg" />
    <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{title}</h2>
  </div>
);

const InfoCard = ({ icon: Icon, label, value }) =>
  value ? (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
      <Icon className="text-slate-400 text-lg mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {label}
        </p>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-0.5 break-words">
          {value}
        </p>
      </div>
    </div>
  ) : null;

const ContactLink = ({ icon: Icon, label, value, href, external = false }) => (
  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
    <Icon className="text-slate-400 text-lg mt-0.5 flex-shrink-0" />
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </p>
      {value && href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline mt-0.5 break-all"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          {value || "Not provided"}
        </p>
      )}
    </div>
  </div>
);

export default ViewCandidate;
