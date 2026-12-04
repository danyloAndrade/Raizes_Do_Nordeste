import { useState } from "react";
import { Check, CreditCard, LoaderCircle, QrCode, X, XCircle } from "lucide-react";
import { useOrder } from "../context/OrderContext";

export default function PaymentGatewayModal({ onClose, onSuccess }) {
  const { total } = useOrder();
  const [method, setMethod] = useState("Pix");
  const [stage, setStage] = useState("sending");

  function approve() {
    const order = onSuccess(method);
    if (order) setStage("approved");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#162b22]/55 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="payment-title">
      <section className="relative w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl sm:p-8">
        {stage !== "approved" && <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-2 text-[#7c8981] hover:bg-sand" aria-label="Fechar"><X size={18} /></button>}
        {stage === "sending" && (
          <>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-forest"><LoaderCircle className="animate-spin" size={23} /></div>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[.18em] text-clay">Gateway de pagamento</p>
            <h2 id="payment-title" className="mt-1 font-display text-2xl font-bold text-forest">Enviando solicitação ao serviço externo...</h2>
            <p className="mt-2 text-sm text-[#738078]">Escolha uma forma de pagamento para simular a transação de <strong className="text-ink">R$ {total.toFixed(2).replace(".", ",")}</strong>.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[{ label: "Pix", icon: QrCode }, { label: "Cartão", icon: CreditCard }].map(({ label, icon: Icon }) => (
                <button key={label} onClick={() => setMethod(label)} className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-bold ${method === label ? "border-forest bg-[#f0f5ef] text-forest" : "border-[#e8ece7] text-[#78847c]"}`}>
                  <Icon size={17} /> {label}
                </button>
              ))}
            </div>
            {method === "Pix" && <div className="mt-4 flex items-center gap-4 rounded-2xl bg-sand p-4"><div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl border-4 border-white bg-white text-forest"><QrCode size={48} /></div><p className="text-xs leading-5 text-[#68766e]">QR Code ilustrativo<br /><strong>Raízes do Nordeste</strong><br />Ambiente de demonstração</p></div>}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={() => setStage("failed")} className="rounded-xl border border-[#f1d8d1] px-3 py-3 text-xs font-bold text-clay hover:bg-[#fff7f4]">Simular recusa</button>
              <button onClick={approve} className="rounded-xl bg-forest px-3 py-3 text-xs font-bold text-white hover:bg-leaf">Simular aprovação</button>
            </div>
            <p className="mt-3 text-center text-[10px] text-[#9aa39d]">Fluxo de integração simulada · nenhuma cobrança será realizada.</p>
          </>
        )}
        {stage === "failed" && (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#fff0eb] text-clay"><XCircle size={28} /></span>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[.18em] text-clay">Falha / Recusa na Transação</p>
            <h2 id="payment-title" className="mt-2 font-display text-2xl font-bold text-forest">Não foi dessa vez</h2>
            <p className="mt-2 text-sm leading-6 text-[#738078]">A simulação foi recusada. Seu carrinho continua salvo, sem alterações.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button onClick={onClose} className="rounded-xl border border-forest/15 px-4 py-3 text-sm font-bold text-forest">Voltar ao carrinho</button>
              <button onClick={() => setStage("sending")} className="rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white">Tentar novamente</button>
            </div>
          </div>
        )}
        {stage === "approved" && (
          <div className="py-5 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#e6f3e5] text-leaf"><Check size={30} strokeWidth={3} /></span>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[.18em] text-leaf">Pagamento Aprovado</p>
            <h2 id="payment-title" className="mt-2 font-display text-2xl font-bold text-forest">Pedido recebido!</h2>
            <p className="mt-2 text-sm text-[#738078]">Seu pedido já está na fila da cozinha. Acompanhe o preparo no seu canal.</p>
            <button onClick={onClose} className="mt-6 w-full rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white">Acompanhar pedido</button>
          </div>
        )}
      </section>
    </div>
  );
}
