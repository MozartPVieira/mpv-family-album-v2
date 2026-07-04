import StatCard from "@/app/components/ui/StatCard";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Bem-vindo ao MPV Family Album V2.
        </p>
      </div>

      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Famílias"
          value={1}
          icon="👨‍👩‍👧"
        />

        <StatCard
          title="Membros"
          value={8}
          icon="👤"
        />

        <StatCard
          title="Fotos"
          value={120}
          icon="📸"
        />

        <StatCard
          title="Eventos"
          value={3}
          icon="📅"
        />
      </section>
    </div>
  );
}