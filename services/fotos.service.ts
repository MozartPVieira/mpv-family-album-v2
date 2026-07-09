export type Foto = {
  id: string;
  titulo: string;
  imagemUrl: string;
  familyId: string;
  family: {
    nome: string;
  };
};

const BASE_URL = "/api/fotos";

export async function getFotos(): Promise<Foto[]> {
  const res = await fetch(BASE_URL, { cache: "no-store" });

  if (!res.ok) throw new Error("Erro ao buscar fotos");

  return res.json();
}

export async function createFoto(data: {
  titulo: string;
  imagemUrl: string;
  familyId: string;
}) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Erro ao criar foto");

  return res.json();
}

export async function deleteFoto(id: string) {
  const res = await fetch(`/api/fotos/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Erro ao deletar foto");

  return res.json();
}