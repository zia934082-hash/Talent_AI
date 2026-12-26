  import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiFileText,
  FiBriefcase,
  FiUser,
  FiX,
  FiCornerDownLeft,
} from "react-icons/fi";
import { apiRequest } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const PAGE_INDEX = [
  { type: "page", title: "Dashboard", subtitle: "Your overview", path: "/dashboard" },
  { type: "page", title: "Jobs", subtitle: "Browse job postings", path: "/jobs" },
  { type: "page", title: "Candidates", subtitle: "Find candidates", path: "/candidates" },
  { type: "page", title: "Applications", subtitle: "Track applications", path: "/applications" },
  { type: "page", title: "Messages", subtitle: "Your conversations", path: "/messages" },
  { type: "page", title: "Analytics", subtitle: "Hiring insights", path: "/analytics" },
];

const typeIcons = {
  page: FiFileText,
  job: FiBriefcase,
  candidate: FiUser,
};

const typeColors = {
  page: "text-primary-600 bg-primary-100 dark:bg-primary-500/20 dark:text-primary-300",
  job: "text-emerald-600 bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-300",
  candidate: "text-purple-600 bg-purple-100 dark:bg-purple-500/20 dark:text-purple-300",
};

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [searchError, setSearchError] = useState("");
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const searchTerm = query.trim();
    if (!searchTerm) return undefined;

    let active = true;
    const timer = setTimeout(async () => {
      try {
        const pageResults = PAGE_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
        );
        const requests = [
          apiRequest(`/api/jobs?search=${encodeURIComponent(searchTerm)}`),
        ];
        if (user?.role === "admin" || user?.role === "recruiter") {
          requests.push(
            apiRequest(`/api/users?role=candidate&search=${encodeURIComponent(searchTerm)}`)
          );
        }

        const [jobResult, candidateResult] = await Promise.all(requests);
        if (!active) return;
        const jobResults = jobResult.jobs.map((job) => ({
          id: job._id,
          type: "job",
          title: job.title,
          subtitle: job.company,
          path: `/jobs/${job._id}`,
        }));
        const candidateResults = (candidateResult?.users || []).map((candidate) => ({
          id: candidate._id,
          type: "candidate",
          title: candidate.name,
          subtitle: candidate.title || "Candidate",
          path: "/candidates",
        }));
        setResults([...pageResults, ...jobResults, ...candidateResults].slice(0, 6));
        setSearchError("");
      } catch (error) {
        if (active) {
          setResults([]);
          setSearchError(error.message);
        }
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, user?.role]);

  // ─── ⌘K / Ctrl+K shortcut ───
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // ─── Close on outside click ───
  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ─── Go to selected result ───
  const goTo = (item) => {
    if (!item) return;
    navigate(item.path);
    setQuery("");
    setIsOpen(false);
  };

  // ─── Keyboard navigation ───
  const onKeyDown = (e) => {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      goTo(results[selectedIndex]);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      {/* Input */}
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setResults([]);
            setSearchError("");
            setIsOpen(true);
            setSelectedIndex(0);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search pages, jobs, candidates..."
          className="w-full pl-11 pr-20 py-2.5 rounded-xl bg-slate-100 border border-transparent 
                     focus:bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-100
                     outline-none transition-all duration-300 text-sm
                     dark:bg-dark-800 dark:focus:bg-dark-700 dark:focus:border-primary-500
                     dark:focus:ring-primary-500/20 dark:text-slate-100 dark:placeholder-slate-500"
        />

        {/* Clear button */}
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults([]);
              setSearchError("");
              inputRef.current?.focus();
            }}
            className="absolute right-14 top-1/2 -translate-y-1/2 p-1 rounded-md 
                       text-slate-400 hover:text-slate-600 hover:bg-slate-200
                       dark:hover:bg-dark-700 dark:hover:text-slate-300 transition-colors"
          >
            <FiX className="text-sm" />
          </button>
        )}

        {/* ⌘K hint (hidden when typing) */}
        {!query && (
          <kbd className="hidden sm:flex items-center gap-1 absolute right-3 top-1/2 -translate-y-1/2 
                          px-2 py-1 text-[10px] font-semibold text-slate-400 
                          bg-slate-200 dark:bg-dark-700 dark:text-slate-500 rounded-md">
            ⌘K
          </kbd>
        )}
      </div>

      {/* Dropdown results */}
      <AnimatePresence>
        {isOpen && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-800 
                       border border-slate-200 dark:border-dark-700 rounded-xl shadow-xl 
                       overflow-hidden z-50"
          >
            {results.length === 0 ? (
              <div className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-dark-700 
                                flex items-center justify-center mx-auto mb-3">
                  <FiSearch className="text-slate-400 text-xl" />
                </div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {searchError ? "Search unavailable" : "No results found"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {searchError || "Try a different keyword"}
                </p>
              </div>
            ) : (
              <>
                <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider 
                                text-slate-400 dark:text-slate-500 
                                border-b border-slate-100 dark:border-dark-700">
                  {results.length} result{results.length > 1 ? "s" : ""}
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {results.map((item, index) => {
                    const Icon = typeIcons[item.type];
                    const isSelected = index === selectedIndex;
                    return (
                      <button
                        key={`${item.type}-${item.id || item.title}`}
                        onClick={() => goTo(item)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left 
                                    transition-colors
                                    ${
                                      isSelected
                                        ? "bg-primary-50 dark:bg-primary-500/10"
                                        : "hover:bg-slate-50 dark:hover:bg-dark-700"
                                    }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
                                      ${typeColors[item.type]}`}
                        >
                          <Icon className="text-sm" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                        {isSelected && (
                          <FiCornerDownLeft className="text-slate-400 text-sm flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="px-3 py-2 border-t border-slate-100 dark:border-dark-700 
                                flex items-center justify-between text-[10px] 
                                text-slate-400 dark:text-slate-500">
                  <span>↑↓ Navigate</span>
                  <span>↵ Open</span>
                  <span>Esc Close</span>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;