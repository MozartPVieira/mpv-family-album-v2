"use client";
const [loading, setLoading] = useState(false);
const [salvando, setSalvando] = useState(false);
import { useEffect, useState } from "react";

import {
  Foto,
  getFotos,
  createFoto,
} from "@/services/fotos.service";

import {
  Family,
  getFamilias,
} from "@/services/familias.service";

export default function FotosPage() {
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [familias, setFamilias] = useState<Family[]>([]);

  const [titulo, setTitulo] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const [familyId, setFamilyId] = useState("");

  async function carregar() {
    const [listaFotos, listaFamilias] = await Promise.all([
      getFotos(),
      getFamilias(),
    ]);

    setFotos(listaFotos);
    setFamilias(listaFamilias);

    if (listaFamilias.length > 0 && !familyId) {
      setFamilyId(listaFamilias[0].id);
    async function carregar() {
  setLoading(true);

  try {
    const [listaFotos, listaFamilias] = await Promise.all([
      getFotos(),
      getFamilias(),
    ]);

    setFotos(listaFotos);
    setFamilias(listaFamilias);

    if (listaFamilias.length > 0 && !familyId) {
      setFamilyId(listaFamilias[0].id);
    }
  } finally {
    setLoading(false);
  }
}}
  }

  useEffect(() => {
    carregar();
  }, []);

 async function salvar() {
  if (!titulo || !imagemUrl || !familyId) return;

  setSalvando(true);

  try {
    await createFoto({
      titulo,
      imagemUrl,
      familyId,
    });

    setTitulo("");
    setImagemUrl("");

    await carregar();
  } finally {
    setSalvando(false);
  }
}

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Fotos
      </h1>

      <div className="rounded-lg border bg-white p-4 space-y-3">

        <input
          className="w-full border rounded p-2"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <input
          className="w-full border rounded p-2"
          placeholder="URL da imagem"
          value={imagemUrl}
          onChange={(e) => setImagemUrl(e.target.value)}
        />

        <select
          className="w-full border rounded p-2"
          value={familyId}
          onChange={(e) => setFamilyId(e.target.value)}
        >
          {familias.map((f) => (
            <option key={f.id} value={f.id}>
              {f.nome}
            </option>
          ))}
        </select>

        <button
  onClick={salvar}
  disabled={salvando}
  className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
>
  {salvando ? "Salvando..." : "Cadastrar Foto"}
</button>
          Cadastrar Foto
        </button>

      </div>

      <div {loading ? (
  <p className="text-gray-500">Carregando fotos...</p>
) : fotos.length === 0 ? (
  <p className="text-gray-500">Nenhuma foto cadastrada ainda.</p>
) : (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    {fotos.map((foto) => (
      <div
        key={foto.id}
        className="rounded-lg border bg-white overflow-hidden shadow-sm"
      >
        <img
          src={foto.imagemUrl}
          alt={foto.titulo}
          className="h-48 w-full object-cover"
        />

        <div className="p-3">
          <h2 className="font-semibold">{foto.titulo}</h2>
          <p className="text-sm text-gray-500">
            {foto.family.nome}
          </p>
        </div>
      </div>
    ))}
  </div>
)}

        {fotos.map((foto) => (

          <div
            key={foto.id}
            className="rounded-lg border bg-white overflow-hidden shadow-sm"
          >
            <img
              src={foto.imagemUrl}
              alt={foto.titulo}
              className="h-48 w-full object-cover"
            />

            <div className="p-3">

              <h2 className="font-semibold">
                {foto.titulo}
              </h2>

              <p className="text-sm text-gray-500">
                {foto.family.nome}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}