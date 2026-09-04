"use server";

import { createResetPasswordLink, createUser, resetPasswordWithToken } from "@/features/auth/service";
import { validateForgotPasswordInput, validateRegisterInput, validateResetPasswordInput } from "@/features/auth/validation";

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export async function registerAction(input: unknown) {
  const parsed = validateRegisterInput(input);
  if (!parsed.success) return { ok: false as const, error: parsed.error };
  try {
    await createUser(parsed.data);
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "No se pudo registrar el usuario.") };
  }
}

export async function forgotPasswordAction(input: unknown) {
  const parsed = validateForgotPasswordInput(input);
  if (!parsed.success) return { ok: false as const, error: parsed.error };
  try {
    return await createResetPasswordLink(parsed.data.email);
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "No se pudo recuperar la contraseña.") };
  }
}

export async function resetPasswordAction(input: unknown) {
  const parsed = validateResetPasswordInput(input);
  if (!parsed.success) return { ok: false as const, error: parsed.error };
  try {
    await resetPasswordWithToken(parsed.data.token, parsed.data.newPassword);
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "No se pudo cambiar la contraseña.") };
  }
}
