export type Foto = {
  id: string;
  titulo: string;
 descricao: string | null;
  imagemUrl: string;
  dataFoto: string | null;
  createdAt: string;
  updatedAt: string;

  familyId: string;

  family: {
    id: string;
    nome: string;
  };
};

export async function getFotos(): Promise<Foto[]> {
  const res = await fetch("/api/fotos");

  if (!res.ok) {
    throw new Error("Erro ao buscar fotos");
  }

  return res.json();
}

export async function createFoto(data: {
  titulo: string;
  descricao?: string;
  imagemUrl: string;
  dataFoto?: string;
  familyId: string;
}) {
  const res = await fetch("/api/fotos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const erro = await res.json();
    throw new Error(erro.error);
  }

  return res.json();
}
export async function deleteFoto(id: string) {
  const res = await fetch(`/api/fotos/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Erro ao excluir foto");
  }

  return res.json();
}