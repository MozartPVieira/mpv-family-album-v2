import Link from "next/link";

const menuItems = [
  { href: "/dashboard", label: "🏠 Dashboard" },
  { href: "/familias", label: "👨‍👩‍👧 Famílias" },
  { href: "/membros", label: "👤 Membros" },
  { href: "/timeline", label: "📰 Timeline" },
  { href: "/fotos", label: "📸 Fotos" },
  { href: "/eventos", label: "📅 Eventos" },
  { href: "/perfil", label: "🙍 Perfil" },
  { href: "/configuracoes", label: "⚙️ Configurações" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-screen">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-blue-600">
          MPV Family Album
        </h1>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-lg px-4 py-2 hover:bg-gray-100 transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}