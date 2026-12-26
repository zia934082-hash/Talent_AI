import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { ROLES, ROLE_META } from "../../../utils/roleConfig";
import { apiRequest } from "../../../utils/api";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from "../../../utils/validators";

const useRegister = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: ROLES.CANDIDATE,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [setupError, setSetupError] = useState("");
  const [registrationMessage, setRegistrationMessage] = useState("");
  const [needsInitialAdmin, setNeedsInitialAdmin] = useState(false);
  const [setupLoading, setSetupLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    apiRequest("/api/auth/setup-status")
      .then(({ needsInitialAdmin: initialAdminRequired }) => {
        setNeedsInitialAdmin(initialAdminRequired);
        setForm((prev) => ({
          ...prev,
          role: initialAdminRequired ? ROLES.ADMIN : ROLES.CANDIDATE,
        }));
      })
      .catch((error) => setSetupError(error.message))
      .finally(() => setSetupLoading(false));
  }, []);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    setServerError("");
    setRegistrationMessage("");
  };

  const validate = () => {
    const newErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(
        form.password,
        form.confirmPassword
      ),
    };
    setErrors(newErrors);
    return Object.values(newErrors).every((e) => !e);
  };

  const submit = async (e) => {
    e.preventDefault();
    setServerError("");
    setRegistrationMessage("");
    if (setupLoading || setupError) return;
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      });
      if (result.success && result.requiresApproval) {
        setRegistrationMessage(
          "Your account was submitted. You can sign in after an admin approves it."
        );
      } else if (result.success) {
        navigate(ROLE_META[result.user.role].redirectTo);
      } else {
        setServerError(result.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return {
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
  };
};

export default useRegister;