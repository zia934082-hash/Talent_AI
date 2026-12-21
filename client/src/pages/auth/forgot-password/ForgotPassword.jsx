import { Link } from "react-router-dom";
import { FiMail, FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { motion } from "framer-motion";

import AuthLayout from "../../../components/auth/AuthLayout";
import InputField from "../../../components/auth/InputField";
import Button from "../../../components/common/Button";
import useForgotPassword from "./useForgotPassword";

const ForgotPassword = () => {
  const { email, error, sent, loading, updateEmail, submit } =
    useForgotPassword();

  return (
    <AuthLayout
      title="Reset password"
      subtitle="We'll send you a recovery link to your inbox"
    >
      {sent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-100 mx-auto flex items-center justify-center mb-4">
            <FiCheckCircle className="text-emerald-600 text-3xl" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-2">
            Email sent!
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            If an account exists for <strong>{email}</strong>, you'll receive a
            recovery link shortly.
          </p>
          <Link
            to="/login"
            className="text-primary-600 hover:text-primary-700 font-semibold text-sm"
          >
            ← Back to Sign In
          </Link>
        </motion.div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <InputField
            label="Email address"
            type="email"
            icon={FiMail}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => updateEmail(e.target.value)}
            error={error}
          />
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Sending..." : "Send Recovery Link"}
          </Button>
          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-primary-600 font-medium transition-colors"
          >
            <FiArrowLeft /> Back to Sign In
          </Link>
        </form>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;