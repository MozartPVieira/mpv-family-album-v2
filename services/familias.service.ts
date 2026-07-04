export type Family = {
  id: string;
  nome: string;
  createdAt: string;
  updatedAt: string;
};
export async function deleteFamilia(id: string) {
  const res = await fetch(`http://localhost:3000/api/familias/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Erro ao deletar família");
  }

  return res.json();
}
export async function getFamilias(): Promise<Family[]> {
  const res = await fetch("http://localhost:3000/api/familias", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Erro ao buscar famílias");
  }

  return res.json();
}

export async function createFamilia(nome: string) {
  const res = await fetch("http://localhost:3000/api/familias", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nome }),
  });

  if (!res.ok) {
    throw new Error("Erro ao criar família");
  }

  return res.json();
}