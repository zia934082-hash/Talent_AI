import { Link } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiArrowRight,
  FiAlertCircle,
} from "react-icons/fi";
import { motion } from "framer-motion";

import AuthLayout from "../../../components/auth/AuthLayout";
import InputField from "../../../components/auth/InputField";
import RoleSelector from "../../../components/auth/RoleSelector";
import PasswordStrength from "../../../components/auth/PasswordStrength";
import Button from "../../../components/common/Button";
import useRegister from "./useRegister";
import { ROLES } from "../../../utils/roleConfig";

const Register = () => {
  const {
    form,
    errors,
    serverError,
    setupError,
    registrationMessage,
    needsInitialAdmin,
    setupLoading,
    loading,
    updateField,
    submit,
  } = useRegister();

  return (
    <AuthLayout
      title={needsInitialAdmin ? "Create the admin account" : "Create your account"}
      subtitle={
        needsInitialAdmin
          ? "Set up the first admin account for your Talent_AI platform"
          : "Join Talent_AI and let AI find your perfect match"
      }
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

        {setupError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
            Unable to check account setup: {setupError}
          </div>
        )}

        {registrationMessage && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-700">
            {registrationMessage}
          </div>
        )}

        {setupLoading ? (
          <p className="text-center text-sm text-slate-500">
            Checking account setup...
          </p>
        ) : !setupError ? (
          <RoleSelector
            value={form.role}
            onChange={(role) => updateField("role", role)}
            allowedRoles={
              needsInitialAdmin
                ? [ROLES.ADMIN]
                : [ROLES.CANDIDATE, ROLES.RECRUITER]
            }
          />
        ) : null}

        <InputField
          label="Full Name"
          icon={FiUser}
          placeholder="John Doe"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          error={errors.name}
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

        <div>
          <InputField
            label="Password"
            type="password"
            icon={FiLock}
            placeholder="Create a strong password"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
            error={errors.password}
          />
          <PasswordStrength password={form.password} />
        </div>

        <InputField
          label="Confirm Password"
          type="password"
          icon={FiLock}
          placeholder="Re-enter your password"
          value={form.confirmPassword}
          onChange={(e) => updateField("confirmPassword", e.target.value)}
          error={errors.confirmPassword}
        />

        <label className="flex items-start gap-2 text-sm text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            required
            className="rounded accent-primary-600 mt-1"
          />
          <span>
            I agree to the{" "}
            <span className="text-primary-600 font-semibold">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-primary-600 font-semibold">
              Privacy Policy
            </span>
          </span>
        </label>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading || setupLoading || Boolean(setupError)}
        >
          {loading ? "Creating account..." : "Create Account"}
          {!loading && <FiArrowRight />}
        </Button>

        <p className="text-center text-sm text-slate-500 pt-2">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;