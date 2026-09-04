type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export type LoginInput = { email: string; password: string };
export type RegisterInput = {
  nombre: string;
  apellido: string;
  username: string;
  email: string;
  password: string;
};
export type ForgotPasswordInput = { email: string };
export type ResetPasswordInput = { token: string; newPassword: string };

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function bodyOf(input: unknown): Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input)
    ? input as Record<string, unknown> : {};
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validPassword(password: string): boolean {
  return password.length >= 6 && Buffer.byteLength(password, "utf8") <= 72;
}

export function validateLoginInput(input: unknown): ValidationResult<LoginInput> {
  const body = bodyOf(input);
  const email = text(body.email).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) return { success: false, error: "Email y contraseña son obligatorios." };
  if (!emailRegex.test(email)) return { success: false, error: "Email inválido." };
  return { success: true, data: { email, password } };
}

export function validateRegisterInput(input: unknown): ValidationResult<RegisterInput> {
  const body = bodyOf(input);
  const nombre = text(body.nombre);
  const apellido = text(body.apellido);
  const username = text(body.username).toLowerCase();
  const login = validateLoginInput(body);
  if (!nombre || !apellido || !username) {
    return { success: false, error: "Nombre, apellido y nombre de usuario son obligatorios." };
  }
  if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
    return { success: false, error: "El usuario debe tener entre 3 y 40 letras, números, puntos, guiones o guiones bajos." };
  }
  if (!login.success) return login;
  if (!validPassword(login.data.password)) {
    return { success: false, error: "La contraseña debe tener al menos 6 caracteres y ocupar como máximo 72 bytes." };
  }
  return { success: true, data: { nombre, apellido, username, ...login.data } };
}

export function validateForgotPasswordInput(input: unknown): ValidationResult<ForgotPasswordInput> {
  const email = text(bodyOf(input).email).toLowerCase();
  if (!emailRegex.test(email)) return { success: false, error: "Ingresá un email válido." };
  return { success: true, data: { email } };
}

export function validateResetPasswordInput(input: unknown): ValidationResult<ResetPasswordInput> {
  const body = bodyOf(input);
  const token = text(body.token);
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
  if (!token) return { success: false, error: "Falta el enlace de recuperación." };
  if (!validPassword(newPassword)) {
    return { success: false, error: "La contraseña debe tener al menos 6 caracteres y ocupar como máximo 72 bytes." };
  }
  return { success: true, data: { token, newPassword } };
}
