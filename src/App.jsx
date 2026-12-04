import { useState } from "react";
import NavbarMulticanal from "./components/NavbarMulticanal";
import LgpdBanner from "./components/LgpdBanner";
import ClienteView from "./pages/ClienteView";
import TotemView from "./pages/TotemView";
import OperacionalView from "./pages/OperacionalView";

export default function App() {
  const [activeChannel, setActiveChannel] = useState("cliente");

  return (
    <div className="min-h-screen bg-[#fbfaf6] text-ink">
      <NavbarMulticanal activeChannel={activeChannel} onChange={setActiveChannel} />
      {activeChannel === "cliente" && <ClienteView />}
      {activeChannel === "totem" && <TotemView />}
      {activeChannel === "operacional" && <OperacionalView />}
      <footer className="border-t border-[#e7eae4] bg-white px-4 py-6 text-center text-[10px] text-[#8b978f]">
        <p>Rede Raízes do Nordeste · Projeto demonstrativo de experiência multicanal</p>
        <p className="mt-1">Sabores regionais, feitos com afeto. 🌵</p>
      </footer>
      <LgpdBanner />
    </div>
  );
}
