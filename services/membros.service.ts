export type Membro = {
  id: string;
  nome: string;
  apelido: string | null;
  cidade: string | null;
  estado: string | null;
  familyId: string;
  createdAt: string;
  updatedAt: string;

  family: {
    id: string;
    nome: string;
  };
};

export type NovoMembro = {
  nome: string;
  apelido?: string;
  cidade?: string;
  estado?: string;
  familyId: string;
};

const API = "/api/membros";

export async function getMembros(): Promise<Membro[]> {
  const res = await fetch(API, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Erro ao buscar membros");
  }

  return res.json();
}

export async function createMembro(data: NovoMembro) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const erro = await res.json();
    throw new Error(erro.error || "Erro ao criar membro");
  }

  return res.json();
}

export async function deleteMembro(id: string) {
  const res = await fetch(`/api/membros/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Erro ao excluir membro");
  }

  return res.json();
}