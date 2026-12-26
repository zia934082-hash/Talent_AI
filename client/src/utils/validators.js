// ═══════════════════════════════════════════════════════════════
// Centralized validation rules — used across all forms
// ═══════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────
// BASIC VALIDATORS (return "" if valid, error message if not)
// ─────────────────────────────────────────────────────────────

export const validateName = (name) => {
  if (!name || !name.trim()) return "Full name is required";
  if (name.trim().length < 3) return "Name must be at least 3 characters";
  if (name.trim().length > 60) return "Name is too long";
  return "";
};

export const validateEmail = (email) => {
  if (!email || !email.trim()) return "Email is required";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Invalid email address";
  return "";
};

export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < 6) return "Password must be at least 6 characters";
  return "";
};

export const validateConfirmPassword = (password, confirm) => {
  if (!confirm) return "Please confirm your password";
  if (password !== confirm) return "Passwords do not match";
  return "";
};

//   Phone — digits only, 10-15 digits (allows leading +)
export const validatePhone = (phone) => {
  if (!phone || !phone.trim()) return "Phone number is required";
  // Strip formatting (spaces, dashes, parens, +) → check only digits
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length < 10) return "Phone must be at least 10 digits";
  if (digits.length > 15) return "Phone must be at most 15 digits";
  if (!/^[\d\s\-()+]+$/.test(phone)) return "Phone can only contain digits";
  return "";
};

//   CNIC — Pakistan format 12345-1234567-1 (auto-format supported)
export const validateCNIC = (cnic) => {
  if (!cnic || !cnic.trim()) return "CNIC is required";
  // Strip formatting first → check 13 digits
  const digits = cnic.replace(/[^\d]/g, "");
  if (digits.length !== 13)
    return "CNIC must be 13 digits (format: 12345-1234567-1)";
  // If formatted, check exact pattern
  if (cnic.includes("-") && !/^\d{5}-\d{7}-\d$/.test(cnic.trim())) {
    return "CNIC format must be 12345-1234567-1";
  }
  return "";
};

//  Company name
export const validateCompany = (company) => {
  if (!company || !company.trim()) return "Company is required";
  if (company.trim().length < 2) return "Company name is too short";
  return "";
};

//  Location
export const validateLocation = (loc) => {
  if (!loc || !loc.trim()) return "Location is required";
  return "";
};

//   URL (optional — allows empty)
export const validateURL = (url) => {
  if (!url || !url.trim()) return ""; // Optional
  try {
    new URL(url);
    return "";
  } catch {
    return "Enter a valid URL (e.g. https://...)";
  }
};

//   Optional text — no validation
export const validateOptional = () => "";

// ═══════════════════════════════════════════════════════════════
// INPUT FORMATTERS — transform on change
// ═══════════════════════════════════════════════════════════════

/**
 * Format CNIC input → "12345-1234567-1"
 * Auto-inserts dashes as user types (digits only)
 *
 * Examples:
 *   "4210112345671"       → "42101-1234567-1"
 *   "42101"               → "42101"
 *   "42101-12"            → "42101-12"
 *   "abc123"              → "123" (strips non-digits)
 */
export const formatCNIC = (value) => {
  // Strip everything except digits
  const digits = (value || "").replace(/\D/g, "").slice(0, 13);

  // Build formatted string progressively
  if (digits.length <= 5) return digits;
  if (digits.length <= 12) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`;
};

/**
 * Format phone input — allows leading + and digits/spaces only
 * Strips everything except digits and optional leading +
 *
 * Examples:
 *   "+92 300 1234567" → "+92 300 1234567"  (unchanged)
 *   "abc123def"       → "123"
 *   "+92abc300"       → "+92300"
 */
export const formatPhone = (value) => {
  let v = (value || "").replace(/[^\d+\s-]/g, ""); // strip letters/symbols
  // Only one + at the very start
  if (v.startsWith("+")) {
    v = "+" + v.slice(1).replace(/\+/g, "");
  } else {
    v = v.replace(/\+/g, "");
  }
  return v.slice(0, 18); // cap length
};

/**
 * Digits-only input (e.g. salary)
 */
export const formatDigitsOnly = (value) => {
  return (value || "").replace(/\D/g, "");
};

// ═══════════════════════════════════════════════════════════════
// OBJECT VALIDATOR — validate whole form in one call
// ═══════════════════════════════════════════════════════════════

/**
 * Validate an object of fields
 * @param {Object} values - form values
 * @param {Object} rules  - { fieldName: validatorFn }
 * @returns {Object} errors - { fieldName: errorMessage }
 *
 * Usage:
 *   const errors = validateForm(form, {
 *     name: validateName,
 *     email: validateEmail,
 *     phone: validatePhone,
 *     cnic: validateCNIC,
 *   });
 */
export const validateForm = (values, rules) => {
  const errors = {};
  for (const [field, validator] of Object.entries(rules)) {
    const err = validator(values[field], values);
    if (err) errors[field] = err;
  }
  return errors;
};

/**
 * Returns true if the errors object has no error messages
 */
export const isValid = (errors) =>
  Object.values(errors).every((v) => !v);