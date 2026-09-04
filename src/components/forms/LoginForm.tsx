"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (result?.error) setError("Usuario o contraseña incorrectos");
    else if (result?.ok) router.replace("/dashboard");
  };

  return (
    <div className="w-full max-w-md bg-bg-card-light rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-subtle">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-primary">Bienvenido de nuevo</h2>
        <p className="text-text-muted-light mt-2 text-sm">Ingresa tus credenciales para acceder</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {error && (
          <div className="bg-red-50 text-error p-3 rounded-xl text-sm text-center border border-red-100">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-primary ml-1">Email</label>
          <input
            type="email"
            placeholder="correo@restaurante.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-primary ml-1">Contraseña</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center justify-end">
          <Link href="/recuperar" className="text-sm text-accent hover:text-accent-hover font-medium transition-colors">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 mt-2"
        >
          {loading ? "Iniciando sesión..." : "Iniciar sesión"}
        </Button>

        <div className="text-center text-sm text-text-muted-light pt-4 border-t border-gray-subtle/50 mt-6">
          ¿No tienes una cuenta? {" "}
          <Link href="/register" className="text-accent hover:text-accent-hover font-semibold transition-colors">
            Crear cuenta
          </Link>
        </div>
      </form>
    </div>
  );
}