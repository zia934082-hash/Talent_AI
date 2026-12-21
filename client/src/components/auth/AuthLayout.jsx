import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import Logo from "../common/Logo"; // ⭐

const features = [
  "AI-powered job matching in seconds",
  "Smart candidate ranking & shortlisting",
  "Real-time analytics & hiring insights",
  "Secure role-based access for teams",
];

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-dark-950 transition-colors duration-300">
      {/* LEFT — Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slow" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          {/* ⭐ Logo — using shared component */}
          <div className="flex items-center gap-3">
            <Logo size="lg" />
            <div>
              <h1 className="text-2xl font-bold">
                Talent<span className="text-primary-200">AI</span>
              </h1>
              <p className="text-xs text-primary-200 tracking-widest">
                SMART HIRING PLATFORM
              </p>
            </div>
          </div>

          {/* ... rest unchanged ... */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Hire smarter.
              <br />
              Match faster.
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-md">
              Our AI engine connects the right people with the right
              opportunities — automatically.
            </p>

            <div className="space-y-3">
              {features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 text-sm text-primary-50"
                >
                  <FiCheckCircle className="text-emerald-300 flex-shrink-0 text-lg" />
                  {f}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <p className="text-xs text-primary-300">
            © {new Date().getFullYear()} Talent_AI — Final Year Project
          </p>
        </div>
      </div>

      {/* RIGHT — Form side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* ⭐ Mobile logo — using shared component */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <Logo size="md" />
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
              Talent<span className="text-primary-600 dark:text-primary-400">AI</span>
            </h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              {title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">{subtitle}</p>
          </div>

          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;