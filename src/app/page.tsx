import Header from "@/components/layout/Header";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-full flex flex-col bg-bg-light">
      <Header />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-3xl opacity-70 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl opacity-70 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 py-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Sistema 2026 Ready
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-primary tracking-tight mb-6">
            Gestión Inteligente{" "}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-hover mt-2">
              Para tu Restaurante
            </span>
          </h1>

          <p className="mt-4 text-xl md:text-2xl text-text-muted-light max-w-2xl mx-auto leading-relaxed mb-10">
            Simplifica las operaciones de tu negocio gastronómico. Toma pedidos, gestiona mesas y analiza tus ventas en una plataforma minimalista.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover transition-all shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5"
            >
              Comenzar Gratis
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-4 bg-white text-primary border border-gray-subtle font-semibold rounded-xl hover:bg-gray-50 transition-all hover:-translate-y-0.5"
            >
              Iniciar Sesión
            </Link>
          </div>

          {/* Mockup / Dashboard Preview Placeholder */}
          <div className="mt-20 relative mx-auto w-full max-w-5xl">
            <div className="rounded-2xl border border-gray-subtle/50 bg-white/50 backdrop-blur-sm p-2 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-t from-bg-light via-transparent to-transparent z-10 pointer-events-none rounded-2xl h-80 bottom-0 top-auto"></div>
              <div className="rounded-xl border border-gray-subtle/30 bg-bg-card-light overflow-hidden aspect-[16/9] md:aspect-[21/9] flex items-center justify-center relative">
                {/* Decorative UI elements mimicking a dashboard inside the mockup */}
                <div className="absolute inset-0 p-8 grid grid-cols-3 gap-6 opacity-40">
                  <div className="col-span-2 space-y-6">
                    <div className="h-32 bg-gray-100 rounded-xl"></div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="h-40 bg-gray-100 rounded-xl"></div>
                      <div className="h-40 bg-gray-100 rounded-xl"></div>
                    </div>
                  </div>
                  <div className="col-span-1 space-y-6">
                    <div className="h-16 bg-gray-100 rounded-xl"></div>
                    <div className="h-60 bg-gray-100 rounded-xl"></div>
                  </div>
                </div>
                <p className="text-text-muted-light/60 font-medium z-10 flex flex-col items-center gap-2">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                  Interfaz Minimalista
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}