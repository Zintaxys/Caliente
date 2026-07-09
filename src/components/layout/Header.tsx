import { Link } from "react-router-dom";
import { Search, User, Menu, Dices, Trophy, Coins } from "lucide-react";

export function Header() {
  return (
    <header className="flex flex-col z-50 w-full bg-[#1a1a1a] shadow-md border-b border-white/10">
      <div className="flex h-14 items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-1 text-white hover:text-white/80">
            <Menu className="h-6 w-6" />
          </button>
          <Link to="/" className="flex items-center gap-2 font-black italic tracking-tighter text-2xl text-[#E30613]">
            CALIENTE<span className="text-xs normal-case tracking-normal text-white">.MX</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-sm">
            <Search className="h-4 w-4 mr-2 text-white/50" />
            <input 
              type="text" 
              placeholder="Buscar evento..." 
              className="bg-transparent border-none outline-none text-white placeholder:text-white/50 w-48"
            />
          </div>
          <div className="flex flex-col items-end mr-2">
            <span className="text-[10px] text-gray-500 uppercase">Saldo Total</span>
            <span className="font-mono text-sm text-white tracking-tight">$4,500.00 <span className="text-[10px] text-gray-400">MXN</span></span>
          </div>
          <button className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs border border-white/20 text-white hover:bg-gray-600 transition-colors">
            JD
          </button>
        </div>
      </div>
      
      {/* Sub Navigation */}
      <div className="bg-[#121212] border-b border-white/5 overflow-x-auto no-scrollbar">
        <nav className="flex items-center h-16 px-4 gap-6 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap min-w-max">
          <Link to="/" className="flex items-center gap-2 text-white hover:text-[#E30613] transition-colors h-full">
            <Trophy className="h-4 w-4" />
            Deportes
          </Link>
          <Link to="/" className="flex items-center gap-2 text-[#E30613] border-b-2 border-[#E30613] h-full pb-1">
            En Vivo
          </Link>
          <Link to="/casino" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors h-full">
            <Dices className="h-4 w-4" />
            Casino
          </Link>
          <Link to="/cashier" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors h-full">
            <Coins className="h-4 w-4" />
            Cajero
          </Link>
        </nav>
      </div>
    </header>
  );
}
