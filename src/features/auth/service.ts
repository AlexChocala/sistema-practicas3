import { compare, hash } from "bcrypt";
import crypto from "node:crypto";
import { Rol, Usuario } from "@prisma/client";
import { prisma } from "@/lib/prisma";

type AuthUser = {
  id: string;
  email: string;
  nombre: string | null;
  rol: Rol;
};

type TokenPayload = {
  userId: string;
  exp: number;
};

const RESET_TOKEN_EXPIRY_MINUTES = 15;

function getSecret(): string {
  return process.env.NEXTAUTH_SECRET ?? "dev-secret-cambiar-en-produccion";
}

function signResetToken(payload: TokenPayload): string {
  const json = JSON.stringify(payload);
  const data = Buffer.from(json).toString("base64url");
  const signature = crypto
    .createHmac("sha256", getSecret())
    .update(data)
    .digest("base64url");

  return `${data}.${signature}`;
}

function verifyResetToken(token: string): TokenPayload | null {
  const [data, signature] = token.split(".");
  if (!data || !signature) return null;

  const expected = crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
  if (signature !== expected) return null;

  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString()) as TokenPayload;
    if (!payload?.userId || !payload?.exp) return null;
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function toAuthUser(user: Usuario): AuthUser {
  return {
    id: user.id,
    email: user.email,
    nombre: user.nombre,
    rol: user.rol,
  };
}

export async function findUserByEmail(email: string) {
  return prisma.usuario.findUnique({
    where: { email },
  });
}

export async function createUser(input: {
  nombre: string;
  email: string;
  password: string;
  rol: Rol;
}): Promise<AuthUser> {
  const existing = await findUserByEmail(input.email);
  if (existing) {
    throw new Error("El usuario ya existe.");
  }

  const hashedPassword = await hash(input.password, 10);
  const user = await prisma.usuario.create({
    data: {
      nombre: input.nombre,
      email: input.email,
      contrasena: hashedPassword,
      rol: input.rol,
    },
  });

  return toAuthUser(user);
}

export async function verifyCredentials(email: string, password: string): Promise<AuthUser | null> {
  const user = await findUserByEmail(email);
  if (!user) return null;

  const isValid = await compare(password, user.contrasena);
  if (!isValid) return null;

  return toAuthUser(user);
}

export async function createResetPasswordLink(email: string) {
  const user = await findUserByEmail(email);
  if (!user) {
    return {
      ok: true,
      message: "Si el email existe, recibiras un enlace para recuperar la contrasena.",
      link: null,
    };
  }

  const payload: TokenPayload = {
    userId: user.id,
    exp: Date.now() + RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000,
  };
  const token = signResetToken(payload);
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const link = `${baseUrl}/reset-password?token=${token}`;

  return {
    ok: true,
    message: "Enlace de recuperacion generado (simulado).",
    link,
  };
}

export async function resetPasswordWithToken(token: string, newPassword: string) {
  const payload = verifyResetToken(token);
  if (!payload) {
    throw new Error("Token invalido o expirado.");
  }

  const hashedPassword = await hash(newPassword, 10);
  await prisma.usuario.update({
    where: { id: payload.userId },
    data: { contrasena: hashedPassword },
  });

  return { ok: true };
}
