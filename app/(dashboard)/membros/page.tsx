"use client";

import { useEffect, useState } from "react";

import {
  Membro,
  getMembros,
  createMembro,
  deleteMembro,
} from "@/services/membros.service";

import {
  Family,
  getFamilias,
} from "@/services/familias.service";

export default function MembrosPage() {
  const [membros, setMembros] = useState<Membro[]>([]);
  const [familias, setFamilias] = useState<Family[]>([]);

  const [nome, setNome] = useState("");
  const [familyId, setFamilyId] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function loadData() {
    setLoading(true);

    const [listaMembros, listaFamilias] = await Promise.all([
      getMembros(),
      getFamilias(),
    ]);

    setMembros(listaMembros);
    setFamilias(listaFamilias);

    if (listaFamilias.length > 0 && !familyId) {
      setFamilyId(listaFamilias[0].id);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreate() {
    if (!nome.trim() || !familyId) return;

    try {
      setSaving(true);

      await createMembro({
        nome,
        familyId,
      });

      setNome("");

      await loadData();

    } catch (e: any) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await deleteMembro(id);
    await loadData();
  }

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Membros
      </h1>

      <div className="rounded-lg border bg-white p-4 space-y-3">

        <input
          className="w-full rounded border p-2"
          placeholder="Nome do membro"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <select
          className="w-full rounded border p-2"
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
          onClick={handleCreate}
          disabled={saving}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          {saving ? "Salvando..." : "Cadastrar"}
        </button>

      </div>

      <div className="space-y-2">

        {loading ? (
          <p>Carregando...</p>
        ) : membros.length === 0 ? (
          <p>Nenhum membro cadastrado.</p>
        ) : (
          membros.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between rounded border bg-white p-3"
            >
              <div>
  <p className="font-medium">{m.nome}</p>

  <p className="text-sm text-gray-500">
    {m.family.nome}
  </p>
</div>
              <button
                onClick={() => handleDelete(m.id)}
                className="text-red-600 hover:text-red-800"
              >
                Excluir
              </button>
            </div>
          ))
        )}

      </div>

    </div>
  );
}