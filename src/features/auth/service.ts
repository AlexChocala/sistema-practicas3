import { compare, hash } from "bcrypt";
import crypto from "node:crypto";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { UserRole } from "@/types";
import type { RegisterInput } from "@/features/auth/validation";

type UserWithRole = Prisma.usuarioGetPayload<{ include: { rol: true } }>;
type AuthUser = { id: string; email: string; nombre: string; rol: UserRole };
type TokenPayload = { userId: number; exp: number; passwordVersion: string };
const RESET_TOKEN_EXPIRY_MINUTES = 15;

function getSecret(): string {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("Falta configurar NEXTAUTH_SECRET.");
  return secret;
}

function passwordVersion(passwordHash: string): string {
  return crypto.createHmac("sha256", getSecret()).update(passwordHash).digest("hex");
}

function signResetToken(payload: TokenPayload): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
  return `${data}.${signature}`;
}

function verifyResetToken(token: string): TokenPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  const [data, signature] = parts;
  const expected = crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (receivedBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(receivedBuffer, expectedBuffer)) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString()) as TokenPayload;
    if (!Number.isSafeInteger(payload.userId) || payload.userId <= 0 ||
        typeof payload.exp !== "number" || !Number.isFinite(payload.exp) ||
        Date.now() >= payload.exp || typeof payload.passwordVersion !== "string") return null;
    return payload;
  } catch { return null; }
}

function toAuthUser(user: UserWithRole): AuthUser {
  const role = user.rol.nombre;
  if (role !== "ADMIN" && role !== "EMPLEADO") {
    throw new Error("El rol del usuario no está habilitado en esta aplicación.");
  }
  return {
    id: String(user.idUsuario),
    email: user.email,
    nombre: `${user.nombre} ${user.apellido}`.trim(),
    rol: role,
  };
}

export async function findUserByEmail(email: string) {
  return prisma.usuario.findUnique({
    where: { email: email.trim().toLowerCase() },
    include: { rol: true },
  });
}

export async function createUser(input: RegisterInput): Promise<AuthUser> {
  const existing = await prisma.usuario.findFirst({
    where: { OR: [{ email: input.email }, { username: input.username }] },
  });
  if (existing) throw new Error("El email o nombre de usuario ya está registrado.");
  const hashedPassword = await hash(input.password, 10);
  try {
    const user = await prisma.usuario.create({
      data: {
        nombre: input.nombre,
        apellido: input.apellido,
        username: input.username,
        email: input.email,
        passwordHash: hashedPassword,
        // El registro público crea empleados; los permisos se asignan en el servidor.
        rol: { connectOrCreate: { where: { nombre: "EMPLEADO" }, create: { nombre: "EMPLEADO" } } },
      },
      include: { rol: true },
    });
    return toAuthUser(user);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      throw new Error("El email o nombre de usuario ya está registrado. Intentá nuevamente.");
    }
    throw error;
  }
}

export async function verifyCredentials(email: string, password: string): Promise<AuthUser | null> {
  const user = await findUserByEmail(email);
  if (!user || !user.activo) return null;
  if (user.rol.nombre !== "ADMIN" && user.rol.nombre !== "EMPLEADO") return null;
  if (!(await compare(password, user.passwordHash))) return null;
  return toAuthUser(user);
}

export async function createResetPasswordLink(email: string) {
  // La entrega por correo todavía no está implementada. La demo requiere activación local explícita.
  if (process.env.NODE_ENV !== "development" || process.env.AUTH_RESET_DEMO !== "true") {
    return { ok: false as const, error: "La recuperación por correo todavía no está configurada." };
  }
  const user = await findUserByEmail(email);
  if (!user || !user.activo) {
    return { ok: true as const, message: "Si el email existe, recibirás un enlace para recuperar la contraseña.", link: null };
  }
  const token = signResetToken({
    userId: user.idUsuario,
    exp: Date.now() + RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000,
    passwordVersion: passwordVersion(user.passwordHash),
  });
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  return { ok: true as const, message: "Enlace de recuperación generado (demo local).", link: `${baseUrl}/reset-password?token=${token}` };
}

export async function resetPasswordWithToken(token: string, newPassword: string) {
  const payload = verifyResetToken(token);
  if (!payload) throw new Error("Enlace inválido o expirado.");
  const user = await prisma.usuario.findUnique({ where: { idUsuario: payload.userId } });
  if (!user || !user.activo || passwordVersion(user.passwordHash) !== payload.passwordVersion) {
    throw new Error("Enlace inválido o expirado.");
  }
  const hashedPassword = await hash(newPassword, 10);
  const updated = await prisma.usuario.updateMany({
    where: { idUsuario: payload.userId, passwordHash: user.passwordHash, activo: true },
    data: { passwordHash: hashedPassword },
  });
  if (updated.count !== 1) throw new Error("Enlace inválido o expirado.");
  return { ok: true as const };
}
