"use client";

import { Family } from "@/services/familias.service";

type FotoFormProps = {
  titulo: string;
  setTitulo: (value: string) => void;

  imagemUrl: string;
  setImagemUrl: (value: string) => void;

  familyId: string;
  setFamilyId: (value: string) => void;

  familias: Family[];

  salvando: boolean;

  onSalvar: () => void;
};

export default function FotoForm({
  titulo,
  setTitulo,
  imagemUrl,
  setImagemUrl,
  familyId,
  setFamilyId,
  familias,
  salvando,
  onSalvar,
}: FotoFormProps) {
  return (
    <div className="rounded-lg border bg-white p-4 space-y-3">

      <input
        className="w-full rounded border p-2"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <input
        className="w-full rounded border p-2"
        placeholder="URL da imagem"
        value={imagemUrl}
        onChange={(e) => setImagemUrl(e.target.value)}
      />

      <select
        className="w-full rounded border p-2"
        value={familyId}
        onChange={(e) => setFamilyId(e.target.value)}
      >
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
        onClick={onSalvar}
        disabled={salvando}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {salvando ? "Salvando..." : "Cadastrar Foto"}
      </button>

    </div>
  );
}