import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Minus, Plus, QrCode, Smartphone, Sparkles } from "lucide-react";
import { products, units } from "../data/mockData";
import { useOrder } from "../context/OrderContext";
import PaymentGatewayModal from "../components/PaymentGatewayModal";

const money = (value) => `R$ ${value.toFixed(2).replace(".", ",")}`;

export default function TotemView() {
  const {
    selectedUnitId, setSelectedUnitId, cart, cartCount, total, customer, setCustomer,
    availability, addToCart, updateQuantity, placeOrder,
  } = useOrder();
  const [started, setStarted] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [cpf, setCpf] = useState(customer.cpf || "");
  const [cpfSaved, setCpfSaved] = useState(Boolean(customer.cpf));
  const menuProducts = products.filter((product) => availability[product.id]?.[selectedUnitId] ?? product.availability[selectedUnitId]);

  // A tela de descanso mantém o fluxo do totem simples e próprio para interação touch.
  if (!started) {
    return (
      <main className="flex min-h-[calc(100vh-68px)] items-center justify-center bg-[#f7f2e8] px-5 py-10">
        <button onClick={() => setStarted(true)} className="group flex w-full max-w-xl flex-col items-center rounded-[36px] border border-white bg-white px-7 py-12 text-center shadow-soft transition hover:-translate-y-1 sm:px-14 sm:py-16">
          <span className="grid h-24 w-24 place-items-center rounded-[30px] bg-forest text-5xl text-white shadow-lg shadow-forest/20">🌵</span>
          <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[.22em] text-clay">Totem de autoatendimento</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-forest sm:text-5xl">Um sabor do Nordeste?</h1>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#78857d]">Monte seu pedido com calma. A gente prepara com carinho e você retira aqui.</p>
          <span className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-clay px-8 py-4 text-base font-extrabold text-white transition group-hover:bg-[#a84931]">Toque para iniciar <ArrowRight size={20} /></span>
          <span className="mt-5 text-xs font-medium text-[#9aa39d]">Toque na tela para continuar</span>
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button onClick={() => setStarted(false)} className="flex items-center gap-2 text-sm font-bold text-forest"><ArrowLeft size={17} /> Início</button>
        <label className="flex items-center gap-2 rounded-xl border border-[#e5e9e2] bg-white px-3 py-2 text-xs font-bold text-[#7b887f]"><span>Unidade</span><select value={selectedUnitId} onChange={(event) => setSelectedUnitId(event.target.value)} className="bg-transparent text-sm font-bold text-forest outline-none">{units.map((unit) => <option key={unit.id} value={unit.id}>{unit.city}</option>)}</select></label>
      </div>
      <section className="rounded-[26px] bg-forest p-5 text-white sm:p-7">
        <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c4d7bf]">Bem-vindo à Raízes</p>
        <div className="mt-1 flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><h1 className="font-display text-3xl font-bold sm:text-4xl">O que vai ser hoje?</h1><p className="text-sm text-white/70">Toque em um sabor para adicionar ao pedido</p></div>
      </section>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1fr_330px]">
        <section>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {menuProducts.map((product) => {
              const quantity = cart.find((item) => item.id === product.id)?.quantity || 0;
              return <article key={product.id} className="flex min-h-36 items-center gap-4 rounded-[22px] border border-[#e7eae4] bg-white p-4 shadow-sm">
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-sand text-4xl">{product.emoji}</span>
                <div className="min-w-0 flex-1"><p className="text-[9px] font-bold uppercase tracking-widest text-clay">{product.category}</p><h2 className="mt-1 font-display text-base font-bold leading-snug text-forest">{product.name}</h2><p className="mt-1 text-sm font-extrabold text-ink">{money(product.price)}</p></div>
                {quantity ? <div className="flex shrink-0 items-center gap-2"><button onClick={() => updateQuantity(product.id, quantity - 1)} className="grid h-10 w-10 place-items-center rounded-xl bg-sand text-forest" aria-label="Diminuir quantidade"><Minus size={17} /></button><span className="w-5 text-center font-bold">{quantity}</span><button onClick={() => addToCart(product)} className="grid h-10 w-10 place-items-center rounded-xl bg-forest text-white" aria-label="Aumentar quantidade"><Plus size={17} /></button></div> : <button onClick={() => addToCart(product)} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest text-white" aria-label={`Adicionar ${product.name}`}><Plus size={20} /></button>}
              </article>;
            })}
          </div>
          {menuProducts.length === 0 && <p className="rounded-2xl bg-white p-6 text-center text-sm text-[#738078]">Nenhum item disponível nesta unidade.</p>}
        </section>
        <aside className="rounded-[24px] bg-white p-5 shadow-soft lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold text-forest">Seu pedido <span className="text-sm font-sans font-medium text-[#89948d]">({cartCount})</span></h2>
          {cart.length === 0 ? <p className="py-8 text-center text-sm text-[#89948d]">Escolha seus sabores ao lado para começar.</p> : <div className="mt-4 space-y-3">{cart.map((item) => <div key={item.id} className="flex justify-between gap-3 border-b border-[#edf0eb] pb-3 text-sm"><span className="font-semibold text-ink">{item.quantity}× {item.name}</span><span className="shrink-0 text-[#738078]">{money(item.price * item.quantity)}</span></div>)}</div>}
          <div className="mt-4 flex justify-between border-t border-dashed border-[#dfe5dc] pt-4 text-lg font-extrabold text-forest"><span>Total</span><span>{money(total)}</span></div>
          <div className="mt-4 rounded-xl bg-[#f6f7f1] p-3">
            <div className="flex items-center gap-2"><Sparkles size={16} className="text-clay" /><span className="text-xs font-bold text-forest">Quer ganhar pontos?</span></div>
            {cpfSaved ? <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-leaf"><Check size={14} /> CPF identificado para pontuação</p> : <div className="mt-2 flex gap-2"><input value={cpf} onChange={(event) => setCpf(event.target.value)} inputMode="numeric" placeholder="CPF (opcional)" aria-label="CPF opcional para pontuar" className="min-w-0 flex-1 rounded-lg border border-[#e4e9e2] bg-white px-2.5 py-2 text-xs outline-none focus:border-leaf" /><button onClick={() => { setCustomer({ ...customer, cpf }); setCpfSaved(Boolean(cpf)); }} disabled={!cpf.trim()} className="rounded-lg bg-white px-3 text-xs font-bold text-forest disabled:opacity-40">Usar</button></div>}
            <p className="mt-2 text-[9px] leading-4 text-[#89948d]">CPF é opcional e usado para vincular pontos ao Clube Mandacaru.</p>
          </div>
          <button onClick={() => setShowPayment(true)} disabled={!cart.length} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-clay px-4 py-4 text-sm font-extrabold text-white disabled:opacity-40">Pagar pedido <ArrowRight size={17} /></button>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-[#929d95]"><QrCode size={13} /> Pix ou cartão · retirada no balcão</p>
        </aside>
      </div>
      {showPayment && <PaymentGatewayModal onClose={() => setShowPayment(false)} onSuccess={placeOrder} />}
      <button onClick={() => setStarted(false)} className="sr-only">Voltar para tela inicial</button>
      <span className="sr-only"><Smartphone /></span>
    </main>
  );
}
