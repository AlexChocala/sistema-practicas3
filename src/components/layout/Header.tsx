"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();

  // No mostrar este header en auth routes para mantenerlas limpias
  const isAuthRoute = ["/login", "/register", "/recuperar", "/reset-password"].includes(pathname);
  if (isAuthRoute) return null;

  return (
    <header className="sticky top-0 z-50 w-full bg-bg-card-light/80 backdrop-blur-md border-b border-gray-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl font-bold text-primary tracking-tight">
              Restaurante <span className="text-accent">ITB</span>
            </Link>
          </div>

          {/* Navigation / Actions */}
          <div className="flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-text-muted-light hidden sm:block">
                  Hola, <span className="text-primary font-semibold">{session.user?.name}</span>
                </span>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-primary hover:text-accent transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  className="px-4 py-2 text-sm font-medium rounded-lg text-primary bg-gray-100 hover:bg-red-50 hover:text-error transition-colors"
                  onClick={() => signOut({ callbackUrl: "/login" })}
                >
                  Salir
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-sm font-medium text-primary hover:text-accent transition-colors px-3 py-2"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-medium bg-primary text-white hover:bg-primary-hover px-4 py-2 rounded-lg transition-colors shadow-sm"
                >
                  Regístrate
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}