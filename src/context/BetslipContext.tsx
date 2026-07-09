import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BetSelection } from '../types';

interface BetslipContextType {
  selections: BetSelection[];
  addSelection: (selection: BetSelection) => void;
  removeSelection: (eventId: string) => void;
  clearBetslip: () => void;
}

const BetslipContext = createContext<BetslipContextType | undefined>(undefined);

export function BetslipProvider({ children }: { children: ReactNode }) {
  const [selections, setSelections] = useState<BetSelection[]>([]);

  const addSelection = (selection: BetSelection) => {
    setSelections((prev) => {
      // If event already in betslip, update the selection, otherwise add new
      const exists = prev.find((s) => s.eventId === selection.eventId);
      if (exists) {
        return prev.map((s) => (s.eventId === selection.eventId ? selection : s));
      }
      return [...prev, selection];
    });
  };

  const removeSelection = (eventId: string) => {
    setSelections((prev) => prev.filter((s) => s.eventId !== eventId));
  };

  const clearBetslip = () => {
    setSelections([]);
  };

  return (
    <BetslipContext.Provider value={{ selections, addSelection, removeSelection, clearBetslip }}>
      {children}
    </BetslipContext.Provider>
  );
}

export function useBetslip() {
  const context = useContext(BetslipContext);
  if (context === undefined) {
    throw new Error('useBetslip must be used within a BetslipProvider');
  }
  return context;
}
