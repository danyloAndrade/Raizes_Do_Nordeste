import { useState } from "react";
import { Check, ChefHat, CircleCheck, Clock3, PackageCheck, Store, UtensilsCrossed } from "lucide-react";
import { products, units } from "../data/mockData";
import { useOrder } from "../context/OrderContext";

const tabs = [
  { id: "cozinha", label: "Cozinha · KDS", icon: ChefHat },
  { id: "atendente", label: "Atendente", icon: PackageCheck },
  { id: "gerente", label: "Gerente / Admin", icon: Store },
];
const money = (value) => `R$ ${value.toFixed(2).replace(".", ",")}`;

export default function OperacionalView() {
  const { selectedUnitId, setSelectedUnitId, orders, advanceOrder, markDelivered, availability, toggleProductAvailability } = useOrder();
  const [tab, setTab] = useState("cozinha");
  const [code, setCode] = useState("");
  const [notice, setNotice] = useState("");
  const unitOrders = orders.filter((order) => order.unitId === selectedUnitId);
  const activeOrders = unitOrders.filter((order) => !order.delivered);

  function confirmDelivery(event) {
    event.preventDefault();
    // Só liberar a entrega quando o código corresponder a um pedido pronto desta unidade.
    const match = unitOrders.find((order) => order.code === code.trim() && order.status === "Pronto para Retirada" && !order.delivered);
    if (!match) {
      setNotice("Código não encontrado ou pedido ainda não está pronto.");
      return;
    }
    markDelivered(match.id);
    setNotice(`Pedido ${match.id} entregue com sucesso.`);
    setCode("");
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-5 sm:px-6 sm:pt-8">
      <section className="flex flex-col justify-between gap-4 rounded-[26px] bg-forest p-5 text-white sm:flex-row sm:items-end sm:p-7">
        <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c3d6bc]">Painel web operacional</p><h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Operação da casa</h1><p className="mt-2 text-sm text-white/70">Pedidos, atendimento e disponibilidade em tempo real.</p></div>
        <label className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-xs font-bold text-white/75"><Store size={15} /><select value={selectedUnitId} onChange={(event) => setSelectedUnitId(event.target.value)} className="bg-transparent text-sm font-bold text-white outline-none [&>option]:text-ink">{units.map((unit) => <option key={unit.id} value={unit.id}>{unit.city} · {unit.neighborhood}</option>)}</select></label>
      </section>
      <nav className="mt-5 flex gap-2 overflow-x-auto rounded-2xl bg-[#eeeee7] p-1.5" aria-label="Áreas operacionais">
        {tabs.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setTab(id)} className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition sm:text-sm ${tab === id ? "bg-white text-forest shadow-sm" : "text-[#79857d]"}`}><Icon size={17} />{label}</button>)}
      </nav>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[{ label: "Na fila", count: activeOrders.filter((order) => order.status === "Recebido").length, icon: Clock3 }, { label: "Em preparo", count: activeOrders.filter((order) => order.status === "Em Preparo").length, icon: UtensilsCrossed }, { label: "Prontos para retirada", count: activeOrders.filter((order) => order.status === "Pronto para Retirada").length, icon: CircleCheck }].map(({ label, count, icon: Icon }) => <div key={label} className="flex items-center gap-3 rounded-2xl border border-[#e7eae4] bg-white p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-sand text-forest"><Icon size={19} /></span><span><span className="block text-xs text-[#87938b]">{label}</span><strong className="text-xl text-forest">{count}</strong></span></div>)}
      </div>

      {tab === "cozinha" && <section className="mt-7">
        <div className="flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.17em] text-clay">Kitchen display system</p><h2 className="mt-1 font-display text-2xl font-bold text-forest">Fila da cozinha</h2></div><span className="text-xs text-[#87938b]">{activeOrders.length} pedidos ativos</span></div>
        {activeOrders.length === 0 ? <EmptyState text="A fila está tranquila. Os novos pedidos aparecerão aqui automaticamente." /> : <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{activeOrders.map((order) => <OrderCard key={order.id} order={order} onAdvance={() => advanceOrder(order.id)} />)}</div>}
      </section>}

      {tab === "atendente" && <section className="mt-7 grid items-start gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <div className="rounded-[24px] bg-white p-5 shadow-sm sm:p-7"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-forest"><PackageCheck size={22} /></span><p className="mt-5 text-[10px] font-bold uppercase tracking-[.17em] text-clay">Retirada no balcão</p><h2 className="mt-1 font-display text-2xl font-bold text-forest">Conferir pedido</h2><p className="mt-2 text-sm leading-6 text-[#78857d]">Peça o código de quatro dígitos e confirme que o pedido está pronto antes de entregar.</p>
          <form onSubmit={confirmDelivery} className="mt-5"><label className="text-xs font-bold text-ink">Código do pedido<input value={code} onChange={(event) => setCode(event.target.value)} maxLength={4} inputMode="numeric" pattern="[0-9]{4}" required placeholder="Ex.: 4821" className="mt-1.5 w-full rounded-xl border border-[#e4e9e2] px-4 py-3 text-lg tracking-[.35em] outline-none focus:border-leaf" /></label><button className="mt-3 w-full rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white">Confirmar entrega</button></form>
          {notice && <p role="status" className={`mt-3 rounded-xl px-3 py-2 text-xs font-semibold ${notice.includes("sucesso") ? "bg-[#eaf4e8] text-leaf" : "bg-[#fff0eb] text-clay"}`}>{notice}</p>}
        </div>
        <div><h2 className="font-display text-xl font-bold text-forest">Prontos para retirada</h2><div className="mt-3 space-y-3">{unitOrders.filter((order) => order.status === "Pronto para Retirada").map((order) => <div key={order.id} className={`flex items-center justify-between gap-3 rounded-2xl border bg-white p-4 ${order.delivered ? "border-[#dfe8dc] opacity-60" : "border-[#e7eae4]"}`}><div><p className="text-sm font-bold text-forest">{order.id} <span className="ml-1 rounded bg-sand px-2 py-1 font-mono text-xs">{order.code}</span></p><p className="mt-1 text-xs text-[#87938b]">{order.items.map((item) => `${item.quantity}× ${item.name}`).join(" · ")}</p></div>{order.delivered ? <span className="flex items-center gap-1 text-xs font-bold text-leaf"><Check size={15} /> Entregue</span> : <span className="rounded-full bg-[#eaf4e8] px-3 py-1.5 text-[10px] font-bold text-leaf">Aguardando</span>}</div>)}{unitOrders.every((order) => order.status !== "Pronto para Retirada") && <EmptyState text="Nenhum pedido aguardando retirada." />}</div></div>
      </section>}

      {tab === "gerente" && <section className="mt-7">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.17em] text-clay">Gestão de cardápio</p><h2 className="mt-1 font-display text-2xl font-bold text-forest">Disponibilidade por unidade</h2></div><p className="text-xs text-[#87938b]">Alterações são compartilhadas com Cliente e Totem.</p></div>
        <div className="mt-4 overflow-hidden rounded-[22px] border border-[#e7eae4] bg-white">
          <div className="hidden grid-cols-[1fr_130px_130px] gap-3 bg-[#f7f8f3] px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-[#849088] sm:grid"><span>Item do cardápio</span><span>Categoria</span><span className="text-right">Disponível</span></div>
          {products.map((product) => {
            const available = availability[product.id]?.[selectedUnitId] ?? product.availability[selectedUnitId];
            return <div key={product.id} className="flex items-center justify-between gap-3 border-t border-[#edf0eb] px-4 py-3.5 sm:grid sm:grid-cols-[1fr_130px_130px] sm:px-5">
              <div className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-xl">{product.emoji}</span><span className="min-w-0"><span className="block truncate text-sm font-bold text-ink">{product.name}</span><span className="text-[10px] text-[#8b978f] sm:hidden">{product.category}</span></span></div>
              <span className="hidden text-xs text-[#7f8b83] sm:block">{product.category}</span>
              <button onClick={() => toggleProductAvailability(product.id)} aria-pressed={available} className="flex shrink-0 items-center gap-2 rounded-full p-1 text-xs font-bold sm:ml-auto">
                <span className={`relative h-6 w-11 rounded-full transition ${available ? "bg-leaf" : "bg-[#d5dbd4]"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${available ? "left-6" : "left-1"}`} /></span>
                <span className={available ? "text-leaf" : "text-[#98a29b]"}>{available ? "Ativo" : "Pausado"}</span>
              </button>
            </div>;
          })}
        </div>
      </section>}
    </main>
  );
}

function OrderCard({ order, onAdvance }) {
  const nextStatus = order.status === "Recebido" ? "Iniciar preparo" : "Marcar pronto";
  return <article className="rounded-[22px] border border-[#e7eae4] bg-white p-4 shadow-sm">
    <div className="flex items-start justify-between gap-2"><div><p className="font-mono text-sm font-bold text-forest">{order.id}</p><p className="mt-1 text-xs text-[#87938b]">{new Date(order.createdAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })} · {order.customerName}</p></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${order.status === "Recebido" ? "bg-[#fff1e5] text-[#a75a21]" : "bg-[#e8f2e6] text-leaf"}`}>{order.status}</span></div>
    <div className="mt-4 space-y-2 border-y border-dashed border-[#e3e8e1] py-3">{order.items.map((item) => <div key={item.id} className="flex justify-between gap-3 text-sm"><span className="font-semibold text-ink">{item.quantity}× {item.name}</span><span className="shrink-0 text-[#7f8b83]">{money(item.price * item.quantity)}</span></div>)}</div>
    <div className="mt-3 flex items-center justify-between"><span className="text-xs text-[#87938b]">Retirada · código <strong className="font-mono text-forest">{order.code}</strong></span><strong className="text-sm text-forest">{money(order.total)}</strong></div>
    <button onClick={onAdvance} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-white transition hover:bg-leaf">{order.status === "Recebido" ? <UtensilsCrossed size={15} /> : <Check size={15} />}{nextStatus}</button>
  </article>;
}

function EmptyState({ text }) {
  return <div className="mt-4 rounded-[22px] border border-dashed border-[#dce3da] bg-white p-8 text-center"><span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-sand text-forest"><Clock3 size={20} /></span><p className="mt-3 text-sm text-[#78857d]">{text}</p></div>;
}
