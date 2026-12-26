import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { ROLES, ROLE_META } from "../../../utils/roleConfig";
import { validateEmail, validatePassword } from "../../../utils/validators";

const useLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: ROLES.CANDIDATE,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    setServerError("");
  };

  const validate = () => {
    const newErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    };
    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const submit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await login(form);
      if (result.success) {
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
    loading,
    updateField,
    submit,
  };
};

export default useLogin;