"use server";

import { Rol } from "@prisma/client";
import {
  createResetPasswordLink,
  createUser,
  resetPasswordWithToken,
} from "@/features/auth/service";
import {
  validateForgotPasswordInput,
  validateRegisterInput,
  validateResetPasswordInput,
} from "@/features/auth/validation";

export async function registerAction(input: unknown) {
  const parsed = validateRegisterInput(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error };
  }

  try {
    await createUser({
      ...parsed.data,
      rol: parsed.data.rol as Rol,
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Error al registrar." };
  }
}

export async function forgotPasswordAction(input: unknown) {
  const parsed = validateForgotPasswordInput(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error };
  }

  return createResetPasswordLink(parsed.data.email);
}

export async function resetPasswordAction(input: unknown) {
  const parsed = validateResetPasswordInput(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error };
  }

  try {
    await resetPasswordWithToken(parsed.data.token, parsed.data.newPassword);
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Error al resetear." };
  }
}
