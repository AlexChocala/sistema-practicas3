import LogoutButton from "@/components/ui/LogoutButton";

export default function DashboardPage() {
  return (
    <main className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Sesion iniciada.</p>
      <LogoutButton />
    </main>
  );
}
