import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { LiveEvent } from "../types";
import { useBetslip } from "../context/BetslipContext";
import { cn } from "../lib/utils";

// A small component for the odds button to handle flash animations independently
function OddsButton({ 
  value, 
  onClick, 
  isSelected 
}: { 
  value: number; 
  onClick: () => void;
  isSelected: boolean;
}) {
  const [flash, setFlash] = useState<"up" | "down" | null>(null);
  const [prevValue, setPrevValue] = useState(value);

  useEffect(() => {
    if (value > prevValue) {
      setFlash("up");
    } else if (value < prevValue) {
      setFlash("down");
    }
    setPrevValue(value);
    
    if (value !== prevValue) {
      const timer = setTimeout(() => setFlash(null), 1000);
      return () => clearTimeout(timer);
    }
  }, [value, prevValue]);

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex-1 py-2 px-1 text-center rounded-sm font-mono text-sm font-bold transition-all relative overflow-hidden",
        isSelected 
          ? "bg-[#E30613] text-white border border-[#E30613]" 
          : "bg-[#2a2a2a] rounded p-2 text-center text-xs font-mono border border-white/5 hover:border-yellow-500/50 cursor-pointer text-white",
        flash === "up" && !isSelected && "bg-green-900/40 text-green-400 border-green-500/50",
        flash === "down" && !isSelected && "bg-red-900/40 text-red-400 border-red-500/50"
      )}
    >
      {value.toFixed(2)}
    </button>
  );
}

export function LiveOddsGrid() {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const { selections, addSelection } = useBetslip();

  useEffect(() => {
    // Connect to same host, since we're serving Vite from Express
    const socket: Socket = io(window.location.origin);

    socket.on("initial_events", (data: LiveEvent[]) => {
      setEvents(data);
    });

    socket.on("odds_update", (data: LiveEvent[]) => {
      setEvents(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const isSelected = (eventId: string, selection: "1" | "X" | "2") => {
    return selections.some(s => s.eventId === eventId && s.selection === selection);
  };

  const handleOddsClick = (event: LiveEvent, selection: "1" | "X" | "2") => {
    addSelection({
      eventId: event.id,
      team1: event.team1,
      team2: event.team2,
      selection,
      odds: event.odds[selection]
    });
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-12 gap-1 text-[10px] font-bold text-gray-500 uppercase pb-2 border-b border-white/5 px-4 mt-2">
        <div className="col-span-6 flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
          EVENTOS EN VIVO
        </div>
        <div className="col-span-2 text-center">1</div>
        <div className="col-span-2 text-center">X</div>
        <div className="col-span-2 text-center">2</div>
      </div>
      
      <div className="flex flex-col">
        {events.map((event) => (
          <div key={event.id} className="grid grid-cols-12 gap-1 py-3 border-b border-white/5 px-4 items-center hover:bg-white/5 transition-colors">
            {/* Match Info */}
            <div className="col-span-6">
              <div className="text-[10px] text-green-500 font-mono tracking-tight">{event.time}</div>
              <div className="text-sm font-bold text-white uppercase">{event.team1} <span className="text-yellow-500 ml-2">{event.score1}</span></div>
              <div className="text-sm font-bold text-white uppercase">{event.team2} <span className="text-yellow-500 ml-1">{event.score2}</span></div>
            </div>
            
            {/* Odds Grid */}
            <div className="col-span-2">
              <OddsButton 
                value={event.odds["1"]} 
                isSelected={isSelected(event.id, "1")}
                onClick={() => handleOddsClick(event, "1")} 
              />
            </div>
            <div className="col-span-2">
              <OddsButton 
                value={event.odds["X"]} 
                isSelected={isSelected(event.id, "X")}
                onClick={() => handleOddsClick(event, "X")} 
              />
            </div>
            <div className="col-span-2">
              <OddsButton 
                value={event.odds["2"]} 
                isSelected={isSelected(event.id, "2")}
                onClick={() => handleOddsClick(event, "2")} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
