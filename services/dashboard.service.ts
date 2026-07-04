export type DashboardStats = {
  totalFamilias: number;
  totalMembros: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const [familiasResponse, membrosResponse] = await Promise.all([
    fetch("http://localhost:3000/api/familias", {
      cache: "no-store",
    }),
    fetch("http://localhost:3000/api/membros", {
      cache: "no-store",
    }),
  ]);

  if (!familiasResponse.ok || !membrosResponse.ok) {
    throw new Error("Erro ao buscar dados do dashboard.");
  }

  const familias = await familiasResponse.json();
  const membros = await membrosResponse.json();

  return {
    totalFamilias: familias.length,
    totalMembros: membros.length,
  };
}