"use client";

import { useEffect, useState } from "react";
import {
  Family,
  getFamilias,
  createFamilia,
  deleteFamilia,
} from "@/services/familias.service";

export default function FamiliasPage() {
  const [familias, setFamilias] = useState<Family[]>([]);
  const [nome, setNome] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const data = await getFamilias();
      setFamilias(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreate() {
    if (!nome.trim()) return;

    setSaving(true);
    try {
      await createFamilia(nome);
      setNome("");
      await loadData();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await deleteFamilia(id);
    await loadData();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Famílias</h1>

      {/* FORMULÁRIO */}
      <div className="flex gap-2">
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome da família"
          className="border px-3 py-2 rounded-md w-full"
        />

        <button
          onClick={handleCreate}
          disabled={saving}
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          {saving ? "Salvando..." : "Criar"}
        </button>
      </div>

      {/* LISTA */}
      <div className="space-y-2">
        {loading ? (
          <p>Carregando...</p>
        ) : familias.length === 0 ? (
          <p className="text-gray-500">Nenhuma família cadastrada</p>
        ) : (
          familias.map((f) => (
            <div
              key={f.id}
              className="p-3 border rounded-md bg-white flex justify-between items-center"
            >
              <span>{f.nome}</span>

              <button
                onClick={() => handleDelete(f.id)}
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