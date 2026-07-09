import { useState } from "react";
import { useBetslip } from "../../context/BetslipContext";
import { Trash2, X } from "lucide-react";

export function Betslip() {
  const { selections, removeSelection, clearBetslip } = useBetslip();
  const [wager, setWager] = useState<string>("100");

  const totalOdds = selections.reduce((acc, sel) => acc * sel.odds, 1);
  const potentialPayout = selections.length > 0 ? Number(wager) * totalOdds : 0;

  if (selections.length === 0) {
    return (
      <aside className="w-72 bg-[#1a1a1a] border-l border-white/5 hidden xl:flex flex-col flex-shrink-0 h-full">
        <div className="flex border-b border-white/5">
          <button className="flex-1 py-3 text-xs font-bold uppercase tracking-tight border-b-2 border-[#E30613] bg-white/5 text-white">Boleto (0)</button>
          <button className="flex-1 py-3 text-xs font-bold uppercase tracking-tight text-gray-500 hover:text-gray-300">Mis Apuestas</button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-gray-500">
          <p className="text-sm">Tu cupón está vacío.</p>
          <p className="text-xs mt-2">Haz clic en las cuotas para agregar selecciones.</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-72 bg-[#1a1a1a] border-l border-white/5 hidden xl:flex flex-col flex-shrink-0 h-full">
      <div className="flex border-b border-white/5">
        <button className="flex-1 py-3 text-xs font-bold uppercase tracking-tight border-b-2 border-[#E30613] bg-white/5 text-white">Boleto ({selections.length})</button>
        <button className="flex-1 py-3 text-xs font-bold uppercase tracking-tight text-gray-500 hover:text-gray-300">Mis Apuestas</button>
      </div>

      <div className="flex-1 overflow-y-auto pb-2">
        {selections.map((sel) => (
          <div key={sel.eventId} className="p-3 bg-[#242424] m-2 rounded border border-white/10 relative group">
            <div className="flex justify-between items-start">
              <div className="flex-1 pr-4">
                <div className="text-[10px] font-bold text-[#E30613] uppercase">{sel.team1} v {sel.team2}</div>
                <div className="text-xs font-bold text-white mt-1">
                  Resultado Final: {sel.selection === "1" ? sel.team1 : sel.selection === "2" ? sel.team2 : "Empate"}
                </div>
                <div className="text-[10px] text-gray-500 mt-0.5">{sel.team1} vs {sel.team2}</div>
              </div>
              <div className="text-xs font-mono font-bold text-yellow-500">{sel.odds.toFixed(2)}</div>
              <button 
                onClick={() => removeSelection(sel.eventId)}
                className="ml-2 text-gray-600 hover:text-white"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto bg-[#121212] p-4 border-t border-white/10">
        <div className="flex justify-between items-center mb-4 text-xs text-gray-400">
          <span>Importe Total</span>
          <div className="flex items-center bg-[#2a2a2a] border border-white/10 rounded px-2 py-1 w-32">
            <span className="text-xs mr-1">$</span>
            <input 
              type="number" 
              value={wager}
              onChange={(e) => setWager(e.target.value)}
              className="bg-transparent text-right text-xs font-bold w-full outline-none text-white font-mono"
            />
          </div>
        </div>

        <div className="flex justify-between text-sm mb-4">
          <span className="text-gray-400">Ganancia Potencial</span>
          <span className="font-bold text-green-500 font-mono">${potentialPayout.toFixed(2)}</span>
        </div>

        <button className="w-full bg-[#E30613] py-3 rounded font-bold text-sm shadow-lg shadow-red-900/20 active:scale-95 transition-transform uppercase tracking-wider text-white">
          Apostar ${Number(wager).toFixed(2)}
        </button>
        
        <button 
          onClick={clearBetslip}
          className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-gray-300 py-2 mt-2 text-[10px] uppercase tracking-wider transition-colors"
        >
          Borrar todo
        </button>
        <div className="mt-2 flex items-center justify-center space-x-2">
          <input type="checkbox" defaultChecked className="accent-[#E30613] h-3 w-3" />
          <label className="text-[9px] text-gray-500 uppercase tracking-tighter">Aceptar cambios de momios automáticamente</label>
        </div>
      </div>
      
      {/* Mini Tracker */}
      <div className="h-40 bg-black border-t border-white/5 relative flex-shrink-0">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#3c3c3c 1px, transparent 1px)", backgroundSize: "10px 10px" }}></div>
        <div className="relative p-2 h-full flex flex-col items-center justify-center">
          <div className="text-[9px] text-gray-500 uppercase tracking-widest mb-2">Simulación de Partido</div>
          <div className="w-full flex items-center justify-center space-x-4">
            <div className="text-center">
              <div className="w-8 h-8 rounded-full bg-blue-600 mb-1 mx-auto border border-white/10"></div>
              <div className="text-[8px] uppercase font-bold">AME</div>
            </div>
            <div className="flex-1 h-1 bg-gray-800 rounded relative">
              <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]"></div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full bg-red-600 mb-1 mx-auto border border-white/10"></div>
              <div className="text-[8px] uppercase font-bold">GDL</div>
            </div>
          </div>
          <div className="mt-3 text-[10px] italic text-yellow-500 font-bold tracking-tight">Ataque Peligroso: Club América</div>
        </div>
      </div>
    </aside>
  );
}
