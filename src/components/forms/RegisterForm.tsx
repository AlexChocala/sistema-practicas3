"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function RegisterForm() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, apellido, username, email, password }),
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error ?? "No se pudo registrar.");
      return;
    }

    setSuccess("Usuario registrado correctamente.");
    setTimeout(() => {
      router.push("/login");
    }, 1500);
  }

  return (
    <div className="w-full max-w-md bg-bg-card-light rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-subtle">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-primary">Crear Cuenta</h2>
        <p className="text-text-muted-light mt-2 text-sm">Regístrate para usar el sistema</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-50 text-error p-3 rounded-xl text-sm border border-red-100">{error}</div>}
        {success && <div className="bg-emerald-50 text-success p-3 rounded-xl text-sm border border-emerald-100">{success}</div>}

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-primary ml-1">Nombre</label>
          <input
            type="text"
            placeholder="Ej. Juan"
            className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="apellido" className="text-sm font-medium text-primary ml-1">Apellido</label>
          <input id="apellido" type="text" value={apellido} onChange={(e) => setApellido(e.target.value)} required placeholder="Ej. Pérez" className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="username" className="text-sm font-medium text-primary ml-1">Nombre de usuario</label>
          <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required minLength={3} maxLength={40} placeholder="Ej. juan.perez" className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400" />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-primary ml-1">Email</label>
          <input
            type="email"
            placeholder="correo@restaurante.com"
            className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-primary ml-1">Contraseña</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full p-3 border border-gray-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all bg-bg-light/50 text-text-light placeholder:text-gray-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </div>

        <p className="text-sm text-text-muted-light">La cuenta se crea con permisos de empleado.</p>

        <Button
          type="submit"
          className="w-full py-3.5 mt-4"
          disabled={loading || !!success}
        >
          {loading ? "Registrando..." : "Crear usuario"}
        </Button>

        <div className="text-center text-sm text-text-muted-light pt-4 border-t border-gray-subtle/50 mt-6">
          ¿Ya tienes cuenta? {" "}
          <Link href="/login" className="text-accent hover:text-accent-hover font-semibold transition-colors">
            Inicia sesión
          </Link>
        </div>
      </form>
    </div>
  );
}
