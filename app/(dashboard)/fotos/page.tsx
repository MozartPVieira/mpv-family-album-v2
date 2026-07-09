"use client";

import { useEffect, useState } from "react";
import {
  Foto,
  getFotos,
  createFoto,
  deleteFoto,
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

  const [loading, setLoading] = useState(false);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    setLoading(true);

    try {
      const [listaFotos, listaFamilias] = await Promise.all([
        getFotos(),
        getFamilias(),
      ]);

      setFotos(listaFotos);
      setFamilias(listaFamilias);

      if (listaFamilias.length > 0) {
        setFamilyId(listaFamilias[0].id);
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }

  async function salvar() {
    if (!titulo || !imagemUrl || !familyId) {
      alert("Preencha todos os campos.");
      return;
    }

    setSalvando(true);

    try {
      await createFoto({
        titulo,
        imagemUrl,
        familyId,
      });

      setTitulo("");
      setImagemUrl("");

      await carregarDados();
    } catch (err) {
      console.error(err);
      alert("Erro ao cadastrar foto.");
    } finally {
      setSalvando(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deseja realmente excluir esta foto?")) {
      return;
    }

    try {
      console.log("Excluindo:", id);

      await deleteFoto(id);

      setFotos((prev) => prev.filter((foto) => foto.id !== id));
    } catch (err) {
      console.error(err);
      alert("Erro ao excluir foto.");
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
          <option value="">
            Selecione uma família
          </option>

          {familias.map((familia) => (
            <option
              key={familia.id}
              value={familia.id}
            >
              {familia.nome}
            </option>
          ))}
        </select>

        <button
          onClick={salvar}
          disabled={salvando}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {salvando ? "Salvando..." : "Cadastrar Foto"}
        </button>

      </div>

      {loading ? (
        <p>Carregando fotos...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {fotos.map((foto) => (

            <div
              key={foto.id}
              className="border rounded-lg overflow-hidden bg-white shadow"
            >

              <img
                src={foto.imagemUrl}
                alt={foto.titulo}
                className="w-full h-48 object-cover"
              />

              <div className="p-3">

                <h2 className="font-semibold">
                  {foto.titulo}
                </h2>

                <p className="text-sm text-gray-500">
                  {foto.family?.nome}
                </p>

                <button
                  onClick={() => handleDelete(foto.id)}
                  className="mt-3 text-red-600 hover:underline"
                >
                  Excluir
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}