/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BetslipProvider } from "./context/BetslipContext";
import { Header } from "./components/layout/Header";
import { Home } from "./pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <BetslipProvider>
        <div className="flex flex-col h-screen w-full bg-[#0f0f0f] text-gray-200 overflow-hidden font-sans">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Additional routes would go here (Casino, Cashier, etc.) */}
            <Route path="*" element={<Home />} />
          </Routes>
          <footer className="h-10 bg-[#0a0a0a] border-t border-white/10 flex items-center justify-between px-4 text-[10px] text-gray-500 font-medium z-50">
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">JUEGO RESPONSABLE</a>
              <a href="#" className="hover:text-white transition-colors">TÉRMINOS Y CONDICIONES</a>
              <a href="#" className="hover:text-white transition-colors">PERMISO SEGOB DGG/SP/404/97</a>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-green-500 flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span> SISTEMA ONLINE</span>
              <button className="bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 rounded transition-colors">Chat de Soporte</button>
            </div>
          </footer>
        </div>
      </BetslipProvider>
    </BrowserRouter>
  );
}

