export default function Header() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold">
          MPV Family Album
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">
          Bem-vindo!
        </span>

        <button
          className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600 transition"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
