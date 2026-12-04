import { useState } from "react";
import { ChevronRight, Cookie, LockKeyhole, X } from "lucide-react";
import { consentOptions } from "../data/mockData";
import { useOrder } from "../context/OrderContext";

export default function LgpdBanner() {
  const { consents, setConsents } = useOrder();
  const [open, setOpen] = useState(!consents);
  const [preferences, setPreferences] = useState(consents || { essential: true, analytics: false, marketing: false });

  function save(nextPreferences) {
    const saved = { ...nextPreferences, essential: true, updatedAt: new Date().toISOString() };
    setPreferences(saved);
    setConsents(saved);
    setOpen(false);
  }

  function manage() {
    setPreferences(consents || { essential: true, analytics: false, marketing: false });
    setOpen(true);
  }

  return (
    <>
      <button onClick={manage} className="fixed bottom-4 right-4 z-20 flex items-center gap-2 rounded-full border border-forest/10 bg-white px-4 py-2.5 text-xs font-bold text-forest shadow-soft transition hover:-translate-y-0.5" aria-label="Gerenciar privacidade">
        <LockKeyhole size={15} /> Privacidade
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#162b22]/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="privacy-title">
          <section className="w-full max-w-xl rounded-t-[28px] bg-white p-5 shadow-2xl sm:rounded-[28px] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sand text-forest"><Cookie size={22} /></span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.18em] text-clay">Sua escolha importa</p>
                  <h2 id="privacy-title" className="mt-1 font-display text-2xl font-bold text-forest">Privacidade com transparência</h2>
                </div>
              </div>
              {consents && <button onClick={() => setOpen(false)} className="rounded-full p-2 text-[#718078] hover:bg-sand" aria-label="Fechar"><X size={18} /></button>}
            </div>
            <p className="mt-3 text-sm leading-6 text-[#68766e]">
              Usamos dados para fazer seu pedido funcionar. Você decide se autoriza as outras finalidades. Consulte nosso aviso de privacidade para saber mais.
            </p>
            <div className="mt-4 divide-y divide-[#edf0eb]">
              {consentOptions.map((option) => (
                <label key={option.id} className="flex cursor-pointer items-center justify-between gap-4 py-3.5">
                  <span>
                    <span className="block text-sm font-bold text-ink">{option.title}{option.required && <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-leaf">Obrigatório</span>}</span>
                    <span className="mt-0.5 block text-xs leading-5 text-[#7a867f]">{option.description}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={Boolean(preferences[option.id])}
                    disabled={option.required}
                    onChange={(event) => setPreferences((current) => ({ ...current, [option.id]: event.target.checked }))}
                    className="h-5 w-5 accent-forest disabled:opacity-70"
                    aria-label={option.title}
                  />
                </label>
              ))}
            </div>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <button onClick={() => save({ ...preferences, analytics: false, marketing: false })} className="rounded-xl border border-forest/15 px-4 py-3 text-sm font-bold text-forest transition hover:bg-sand">Somente essenciais</button>
              <button onClick={() => save(preferences)} className="flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white transition hover:bg-leaf">Salvar preferências <ChevronRight size={16} /></button>
            </div>
            <button onClick={() => save({ ...preferences, analytics: true, marketing: true })} className="mt-3 w-full py-2 text-xs font-semibold text-[#77847c] underline underline-offset-4">Aceitar todos</button>
          </section>
        </div>
      )}
    </>
  );
}
