import { Link } from "react-router-dom";
import { Trophy, Activity, CalendarDays, Star } from "lucide-react";

export function Sidebar() {
  const sports = [
    { name: "Fútbol", count: 145 },
    { name: "Básquetbol", count: 32 },
    { name: "Tenis", count: 87 },
    { name: "Béisbol", count: 12 },
    { name: "Fútbol Americano", count: 8 },
    { name: "Esports", count: 45 },
    { name: "Boxeo/UFC", count: 24 },
  ];

  return (
    <aside className="w-52 bg-[#1a1a1a] border-r border-white/5 flex flex-col hidden lg:flex flex-shrink-0 h-full">
      <div className="flex-1 overflow-y-auto pb-4">
        <div>
          <div className="p-3 text-[10px] uppercase font-bold text-gray-500 tracking-widest border-b border-white/5">Accesos Rápidos</div>
          <nav className="text-xs py-2">
            <Link to="/" className="px-4 py-2 hover:bg-white/5 cursor-pointer flex justify-between items-center transition-colors">
              <div className="flex items-center gap-2">
                <Star className="h-3 w-3 text-[#E30613]" />
                Liga MX
              </div>
              <span className="text-[10px] bg-[#E30613] text-white px-1 rounded font-bold">8</span>
            </Link>
            <Link to="/" className="px-4 py-2 hover:bg-white/5 cursor-pointer flex justify-between items-center transition-colors">
              <div className="flex items-center gap-2">
                <Activity className="h-3 w-3 text-[#E30613]" />
                Apuestas en Vivo
              </div>
            </Link>
            <Link to="/" className="px-4 py-2 hover:bg-white/5 cursor-pointer flex justify-between items-center transition-colors">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-3 w-3 text-[#E30613]" />
                Eventos de Hoy
              </div>
            </Link>
          </nav>
        </div>

        <div>
          <div className="p-3 text-[10px] uppercase font-bold text-gray-500 tracking-widest border-y border-white/5 mt-2">Deportes A-Z</div>
          <nav className="text-xs py-2">
            {sports.map((sport) => (
              <Link key={sport.name} to="/" className="px-4 py-2 hover:bg-white/5 cursor-pointer flex justify-between items-center transition-colors">
                <span>{sport.name}</span>
                <span className="text-[10px] text-gray-500">{sport.count}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
