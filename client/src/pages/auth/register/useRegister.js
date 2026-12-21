import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { ROLES, ROLE_META } from "../../../utils/roleConfig";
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
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    setServerError("");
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
    if (!validate()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    });
    setLoading(false);

    if (result.success) {
      navigate(ROLE_META[result.user.role].redirectTo);
    } else {
      setServerError(result.message);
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

export default useRegister;