import { useState } from "react";
import { validateEmail } from "../../../utils/validators";

const useForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateEmail = (value) => {
    setEmail(value);
    if (error) setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // simulate API
    setLoading(false);
    setSent(true);
  };

  return { email, error, sent, loading, updateEmail, submit };
};

export default useForgotPassword;