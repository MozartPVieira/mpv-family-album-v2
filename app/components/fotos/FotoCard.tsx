type FotoCardProps = {
  foto: {
    id: string;
    titulo: string;
    imagemUrl: string;
    family: {
      nome: string;
    };
  };

  onDelete: (id: string) => void;
};

export default function FotoCard({
  foto,
  onDelete,
}: FotoCardProps) {
  return (
    <div className="overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md">

      <img
        src={foto.imagemUrl}
        alt={foto.titulo}
        className="h-48 w-full object-cover"
      />

      <div className="space-y-2 p-4">

        <h2 className="font-semibold">
          {foto.titulo}
        </h2>

        <p className="text-sm text-gray-500">
          {foto.family.nome}
        </p>

       <button
  onClick={() => onDelete(foto.id)}
  className="rounded bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
>
  Excluir
</button>
        >
          Excluir
        </button>

      </div>

    </div>
  );
}