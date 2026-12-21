export const validateEmail = (email) => {
  if (!email || !email.trim()) return "Email is required";
  if (!/^\S+@\S+\.\S+$/.test(email)) return "Invalid email address";
  return "";
};

export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < 6) return "Password must be at least 6 characters";
  return "";
};

export const validateName = (name) => {
  if (!name || !name.trim()) return "Full name is required";
  if (name.trim().length < 3) return "Name must be at least 3 characters";
  return "";
};

export const validateConfirmPassword = (password, confirm) => {
  if (!confirm) return "Please confirm your password";
  if (password !== confirm) return "Passwords do not match";
  return "";
};

export const isValid = (errors) =>
  Object.values(errors).every((v) => !v);