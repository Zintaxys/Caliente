import { Sidebar } from "../components/layout/Sidebar";
import { Betslip } from "../components/layout/Betslip";
import { LiveOddsGrid } from "../components/LiveOddsGrid";
import { Play } from "lucide-react";

export function Home() {
  return (
    <div className="flex flex-1 overflow-hidden w-full relative">
      <Sidebar />
      
      <main className="flex-1 bg-[#0f0f0f] flex flex-col overflow-y-auto">
        {/* Live Match Hero Banner */}
        <div className="relative w-full h-40 lg:h-56 bg-neutral-900 border-b border-white/5 overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] to-transparent z-10" />
          <div className="absolute top-4 left-4 z-20">
            <span className="bg-[#E30613] text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest flex items-center gap-1 w-max">
              <Play className="h-3 w-3 fill-current" />
              Streaming en Vivo
            </span>
            <h2 className="text-white text-xl lg:text-2xl font-black mt-2 tracking-tighter uppercase">Club America vs Chivas</h2>
            <p className="text-gray-400 text-xs mt-1 font-bold tracking-tight">Liga MX - Apertura | Clásico Nacional</p>
          </div>
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1518605368461-1e1e1141448b?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
        </div>

        {/* Dynamic Markets Grid */}
        <LiveOddsGrid />
        
        {/* Promo Banner */}
        <div className="mx-4 mt-6 mb-10 p-4 rounded-lg bg-gradient-to-r from-[#E30613] to-red-900 flex items-center justify-between flex-shrink-0">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest opacity-80 text-white">Bono de Bienvenida</div>
            <div className="text-2xl font-black italic tracking-tighter text-white">$3,000 MXN GRATIS</div>
            <div className="text-[10px] bg-black/30 text-white inline-block px-2 py-0.5 rounded mt-1">SÓLO NUEVOS USUARIOS</div>
          </div>
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20 text-white">
            <span className="text-3xl">🎁</span>
          </div>
        </div>
      </main>

      <Betslip />
    </div>
  );
}
