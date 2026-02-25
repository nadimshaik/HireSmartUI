export const validateEmail = (email: string): string => {
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) return "Email is required";
  if (!emailRegex.test(email)) return "Invalid email format";

  return "";
};

export const validatePassword = (password: string): string => {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!password) return "Password is required";
  if (password.length < 8)
    return "Password must be at least 8 characters";
  if (!passwordRegex.test(password))
    return "Password must include uppercase, lowercase, number & special character";

  return "";
};