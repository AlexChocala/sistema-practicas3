import { UserRole } from "@/types";

type ValidationResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  nombre: string;
  email: string;
  password: string;
  rol: UserRole;
};

export type ForgotPasswordInput = {
  email: string;
};

export type ResetPasswordInput = {
  token: string;
  newPassword: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginInput(input: unknown): ValidationResult<LoginInput> {
  const body = input as Partial<LoginInput>;
  if (!body?.email || !body?.password) {
    return { success: false, error: "Email y contrasena son obligatorios." };
  }

  if (!emailRegex.test(body.email)) {
    return { success: false, error: "Email invalido." };
  }

  return {
    success: true,
    data: {
      email: body.email.trim().toLowerCase(),
      password: body.password,
    },
  };
}

export function validateRegisterInput(input: unknown): ValidationResult<RegisterInput> {
  const body = input as Partial<RegisterInput>;
  if (!body?.nombre || !body?.email || !body?.password) {
    return { success: false, error: "Nombre, email y contrasena son obligatorios." };
  }

  if (!emailRegex.test(body.email)) {
    return { success: false, error: "Email invalido." };
  }

  if (body.password.length < 6) {
    return { success: false, error: "La contrasena debe tener al menos 6 caracteres." };
  }

  const rol = body.rol === "ADMIN" ? "ADMIN" : "EMPLEADO";

  return {
    success: true,
    data: {
      nombre: body.nombre.trim(),
      email: body.email.trim().toLowerCase(),
      password: body.password,
      rol,
    },
  };
}

export function validateForgotPasswordInput(input: unknown): ValidationResult<ForgotPasswordInput> {
  const body = input as Partial<ForgotPasswordInput>;
  if (!body?.email) {
    return { success: false, error: "Email obligatorio." };
  }

  if (!emailRegex.test(body.email)) {
    return { success: false, error: "Email invalido." };
  }

  return {
    success: true,
    data: { email: body.email.trim().toLowerCase() },
  };
}

export function validateResetPasswordInput(input: unknown): ValidationResult<ResetPasswordInput> {
  const body = input as Partial<ResetPasswordInput>;
  if (!body?.token || !body?.newPassword) {
    return { success: false, error: "Token y nueva contrasena son obligatorios." };
  }

  if (body.newPassword.length < 6) {
    return { success: false, error: "La nueva contrasena debe tener al menos 6 caracteres." };
  }

  return {
    success: true,
    data: {
      token: body.token,
      newPassword: body.newPassword,
    },
  };
}
