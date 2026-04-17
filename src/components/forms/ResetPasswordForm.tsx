"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

type Props = {
  token?: string;
};

export default function ResetPasswordForm({ token }: Props) {
  const isResetMode = useMemo(() => Boolean(token), [token]);
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleForgotPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    const response = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error ?? "No se pudo generar el enlace.");
      return;
    }

    setMessage(`${data.message} ${data.link ?? ""}`);
  }

  async function handleResetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, newPassword }),
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error ?? "No se pudo resetear la contraseña.");
      return;
    }

    setMessage("Contraseña actualizada correctamente. Ya puedes iniciar sesión.");
  }

  return (
    <div className="w-full max-w-md bg-bg-card-light rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-subtle">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-primary">
          {isResetMode ? "Nueva Contraseña" : "Recuperar Contraseña"}
        </h2>
        <p className="text-text-muted-light mt-2 text-sm">
          {isResetMode ? "Ingresa tu nueva contraseña" : "Te enviaremos un enlace de recuperación"}
        </p>
      </div>

      <form onSubmit={isResetMode ? handleResetPassword : handleForgotPassword} className="space-y-5">
        {error && <div className="bg-red-50 text-error p-3 rounded-xl text-sm border border-red-100">{error}</div>}
        {message && <div className="bg-emerald-50 text-success p-3 rounded-xl text-sm border border-emerald-100 break-words">{message}</div>}

        <div className="space-y-1.5">
          {!isResetMode ? (
            <>
              <label className="text-sm font-medium text-primary ml-1">Email</label>
              <input
                type="email"
                placeholder="correo@restaurante.com"
                className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </>
          ) : (
            <>
              <label className="text-sm font-medium text-primary ml-1">Nueva Contraseña</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={6}
                required
              />
            </>
          )}
        </div>

        <Button
          type="submit"
          className="w-full py-3.5 mt-2"
          disabled={loading}
        >
          {loading ? "Procesando..." : isResetMode ? "Guardar nueva contraseña" : "Generar enlace"}
        </Button>

        <div className="text-center text-sm text-text-muted-light pt-4 border-t border-gray-subtle/50 mt-6">
          <Link href="/login" className="text-accent hover:text-accent-hover font-semibold transition-colors">
            Volver al Login
          </Link>
        </div>
      </form>
    </div>
  );
}
