import { ClipboardList, Monitor, Smartphone } from "lucide-react";

const channels = [
  { id: "cliente", label: "Cliente", description: "App / Web", icon: Smartphone },
  { id: "totem", label: "Totem", description: "Autoatendimento", icon: Monitor },
  { id: "operacional", label: "Operação", description: "Cozinha / Gestão", icon: ClipboardList },
];

export default function NavbarMulticanal({ activeChannel, onChange }) {
  return (
    <header className="sticky top-0 z-30 border-b border-forest/10 bg-[#fbfaf6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button className="flex items-center gap-2.5 text-left" onClick={() => onChange("cliente")} aria-label="Ir para o canal Cliente">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest text-xl text-white">🌵</span>
          <span>
            <span className="block font-display text-base font-bold leading-tight text-forest sm:text-lg">Raízes do Nordeste</span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[.18em] text-clay sm:block">sabores que aproximam</span>
          </span>
        </button>
        <nav className="flex rounded-2xl bg-[#eeeee7] p-1" aria-label="Canais da plataforma">
          {channels.map(({ id, label, description, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onChange(id)}
              aria-current={activeChannel === id ? "page" : undefined}
              title={`${label} — ${description}`}
              className={`flex min-h-10 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition sm:gap-2 sm:px-4 ${
                activeChannel === id ? "bg-white text-forest shadow-sm" : "text-[#65746b] hover:text-forest"
              }`}
            >
              <Icon size={16} strokeWidth={2.2} />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
