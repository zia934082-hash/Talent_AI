import { Link } from "react-router-dom";
import { FiMail, FiLock, FiArrowRight, FiAlertCircle } from "react-icons/fi";
import { motion } from "framer-motion";

// ⭐ NOTE THE IMPORT DEPTH — Login.jsx is 3 levels deep:
//   pages/auth/login/Login.jsx
//   ↑     ↑    ↑
//   ..    ..   ..  →  src/
import AuthLayout from "../../../components/auth/AuthLayout";
import InputField from "../../../components/auth/InputField";
import RoleSelector from "../../../components/auth/RoleSelector";
import Button from "../../../components/common/Button";
import { ROLE_META } from "../../../utils/roleConfig";
import useLogin from "./useLogin";

const Login = () => {
  const { form, errors, serverError, loading, updateField, fillDemo, submit } =
    useLogin();

  return (
    <AuthLayout
      title="Welcome back 👋"
      subtitle="Sign in to your Talent_AI account to continue"
    >
      <form onSubmit={submit} className="space-y-5">
        {serverError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600"
          >
            <FiAlertCircle className="text-lg flex-shrink-0" />
            {serverError}
          </motion.div>
        )}

        <RoleSelector
          value={form.role}
          onChange={(role) => updateField("role", role)}
        />

        <InputField
          label="Email"
          type="email"
          icon={FiMail}
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          error={errors.email}
        />

        <InputField
          label="Password"
          type="password"
          icon={FiLock}
          placeholder="Enter your password"
          value={form.password}
          onChange={(e) => updateField("password", e.target.value)}
          error={errors.password}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
            <input type="checkbox" className="rounded accent-primary-600" />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
          {!loading && <FiArrowRight />}
        </Button>

        <div className="pt-2">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-slate-400 font-medium">
                Quick demo login
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {Object.entries(ROLE_META).map(([key, meta]) => (
              <button
                key={key}
                type="button"
                onClick={() => fillDemo(key)}
                className="px-2 py-2 rounded-lg text-xs font-semibold border-2 border-slate-200
                           hover:border-primary-300 hover:bg-primary-50 hover:text-primary-600
                           text-slate-600 transition-all duration-300"
              >
                {meta.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-slate-500 pt-2">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            Create account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;