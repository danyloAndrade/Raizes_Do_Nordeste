import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight, Clock3, Gift, MapPin, Minus, Plus, Search, ShoppingBag, Sparkles, UserRound } from "lucide-react";
import { campaigns, categories, loyaltyRewards, orderStatuses, products, units } from "../data/mockData";
import { useOrder } from "../context/OrderContext";
import PaymentGatewayModal from "../components/PaymentGatewayModal";

const money = (value) => `R$ ${value.toFixed(2).replace(".", ",")}`;

export default function ClienteView() {
  const {
    selectedUnitId, setSelectedUnitId, selectedUnit, cart, cartCount, subtotal, discount, total,
    customer, setCustomer, points, redemption, toggleReward, orders, availability, addToCart, updateQuantity,
    consents, placeOrder,
  } = useOrder();
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [campaignIndex, setCampaignIndex] = useState(0);
  const [tab, setTab] = useState("cardapio");
  const [showPayment, setShowPayment] = useState(false);
  const [showIdentity, setShowIdentity] = useState(false);
  const [identitySaved, setIdentitySaved] = useState(Boolean(customer.cpf || customer.email));
  const [identityDraft, setIdentityDraft] = useState(customer);

  const visibleProducts = useMemo(
    () => products.filter((product) => {
      const matchesCategory = category === "Todos" || product.category === category;
      const matchesSearch = `${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase());
      const inStock = availability[product.id]?.[selectedUnitId] ?? product.availability[selectedUnitId];
      return matchesCategory && matchesSearch && inStock;
    }),
    [category, query, availability, selectedUnitId],
  );
  const activeOrders = orders.filter((order) => order.customerName === (customer.name || "Cliente") && !order.delivered);
  const campaign = campaigns[campaignIndex];

  function saveIdentity(event) {
    event.preventDefault();
    setCustomer(identityDraft);
    setIdentitySaved(true);
    setShowIdentity(false);
  }

  function handlePaymentSuccess(method) {
    // O pedido criado aqui é publicado no contexto e aparece imediatamente no KDS e no Totem.
    return placeOrder(method);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-5 sm:px-6 sm:pt-8">
      <section className="flex flex-col justify-between gap-4 rounded-[26px] border border-[#e9e9df] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sand text-forest"><MapPin size={20} /></span>
          <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#839087]">Peça na unidade</p><p className="mt-0.5 font-bold text-ink">{selectedUnit.city} <span className="font-normal text-[#819087]">· {selectedUnit.neighborhood}</span></p></div>
        </div>
        <select value={selectedUnitId} onChange={(event) => setSelectedUnitId(event.target.value)} className="w-full rounded-xl border border-[#e9ece7] bg-[#fbfaf6] px-4 py-3 text-sm font-semibold text-forest outline-none focus:border-leaf sm:w-auto sm:min-w-64" aria-label="Selecionar unidade">
          {units.map((unit) => <option key={unit.id} value={unit.id}>{unit.city} · {unit.neighborhood}</option>)}
        </select>
      </section>

      <div className="mt-5 flex gap-2 border-b border-[#e8ebe5]">
        {[["cardapio", "Cardápio"], ["dados", "Meus Dados (LGPD)"]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`border-b-2 px-3 py-3 text-sm font-bold transition ${tab === id ? "border-clay text-forest" : "border-transparent text-[#89948d]"}`}>{label}</button>
        ))}
        <button onClick={() => document.getElementById("my-orders")?.scrollIntoView({ behavior: "smooth" })} className="ml-auto flex items-center gap-1.5 px-2 text-xs font-bold text-forest">
          <ShoppingBag size={15} /> Pedidos {cartCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-clay px-1 text-[10px] text-white">{cartCount}</span>}
        </button>
      </div>

      {tab === "dados" ? (
        <section className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-[26px] bg-white p-6 shadow-sm sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-forest"><UserRound size={22} /></span>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[.18em] text-clay">Seus dados, suas escolhas</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-forest">Meus Dados (LGPD)</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#738078]">Revise sua identificação opcional, atualize as permissões e saiba como usamos seus dados para pedidos e benefícios.</p>
            <div className="mt-6 rounded-2xl bg-[#f7f8f3] p-4 text-sm">
              <p><span className="font-semibold text-[#7c8981]">Nome:</span> {customer.name || "Não informado"}</p>
              <p className="mt-2"><span className="font-semibold text-[#7c8981]">CPF:</span> {customer.cpf || "Não informado"}</p>
              <p className="mt-2"><span className="font-semibold text-[#7c8981]">E-mail:</span> {customer.email || "Não informado"}</p>
            </div>
            <button onClick={() => { setIdentityDraft(customer); setShowIdentity(true); }} className="mt-4 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white">Editar meus dados</button>
          </div>
          <div className="rounded-[26px] border border-[#e5e9e2] bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-forest">Consentimentos ativos</h2>
            <p className="mt-2 text-sm text-[#738078]">Você pode mudar suas escolhas a qualquer momento.</p>
            {["essential", "analytics", "marketing"].map((key) => {
              const enabled = key === "essential" || consents?.[key];
              return <div key={key} className="mt-4 flex items-center justify-between border-b border-[#edf0eb] pb-3 text-sm"><span className="capitalize text-ink">{key === "essential" ? "Cookies essenciais" : key === "analytics" ? "Analytics" : "Comunicações promocionais"}</span><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${enabled ? "bg-[#eaf4e8] text-leaf" : "bg-[#f0f1ed] text-[#87938b]"}`}>{enabled ? "Ativo" : "Desativado"}</span></div>;
            })}
            <button onClick={() => document.querySelector('[aria-label="Gerenciar privacidade"]')?.click()} className="mt-5 text-sm font-bold text-clay underline underline-offset-4">Gerenciar consentimentos</button>
            <p className="mt-4 text-xs leading-5 text-[#89948d]">Ao revogar, suas preferências de comunicação e análise serão atualizadas. Dados necessários a pedidos já realizados podem ser mantidos conforme obrigações legais.</p>
          </div>
          {showIdentity && <IdentityDialog initial={identityDraft} onClose={() => setShowIdentity(false)} onSave={(updated) => { setCustomer(updated); setIdentitySaved(true); setShowIdentity(false); }} />}
        </section>
      ) : (
        <>
          <section className={`relative mt-5 overflow-hidden rounded-[28px] bg-gradient-to-br ${campaign.color} p-6 sm:mt-7 sm:min-h-[235px] sm:p-9`}>
            <div className="relative z-10 max-w-xl">
              <span className="rounded-full bg-white/65 px-3 py-1.5 text-[10px] font-extrabold tracking-[.18em] text-forest">{campaign.eyebrow}</span>
              <h1 className="mt-4 max-w-md font-display text-3xl font-bold leading-tight text-[#23352d] sm:text-4xl">{campaign.title}</h1>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#42564a]">{campaign.description}</p>
              <button onClick={() => { setCategory("Bebidas"); document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-forest">Descobrir sabores <ArrowRight size={16} /></button>
            </div>
            <span className="absolute -right-2 bottom-0 text-[130px] leading-none opacity-45 sm:right-12 sm:text-[185px]" aria-hidden="true">{campaign.image}</span>
            <div className="absolute bottom-4 right-5 z-10 flex items-center gap-1.5">
              <button onClick={() => setCampaignIndex((campaignIndex + campaigns.length - 1) % campaigns.length)} className="grid h-8 w-8 place-items-center rounded-full bg-white/75 text-forest" aria-label="Promoção anterior"><ChevronLeft size={17} /></button>
              <span className="px-1 text-xs font-bold text-forest">{campaignIndex + 1}/{campaigns.length}</span>
              <button onClick={() => setCampaignIndex((campaignIndex + 1) % campaigns.length)} className="grid h-8 w-8 place-items-center rounded-full bg-white/75 text-forest" aria-label="Próxima promoção"><ChevronRight size={17} /></button>
            </div>
          </section>
          <section className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#e9f0e5] p-4"><p className="text-[10px] font-bold uppercase tracking-widest text-leaf">Sua unidade</p><p className="mt-1 font-bold text-forest">{selectedUnit.hours}</p></div>
            <div className="rounded-2xl bg-white p-4 shadow-sm"><p className="text-[10px] font-bold uppercase tracking-widest text-[#839087]">Endereço</p><p className="mt-1 truncate text-sm font-semibold text-ink">{selectedUnit.address}</p></div>
            <div className="rounded-2xl bg-white p-4 shadow-sm"><p className="text-[10px] font-bold uppercase tracking-widest text-[#839087]">Clube Mandacaru</p><p className="mt-1 font-bold text-clay">🌵 {points} pontos disponíveis</p></div>
          </section>

          <section id="menu" className="mt-8 grid items-start gap-7 lg:grid-cols-[1fr_350px]">
            <div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-clay">Feito aqui, com afeto</p><h2 className="mt-1 font-display text-3xl font-bold text-forest">Nosso cardápio</h2></div>
                <label className="flex items-center gap-2 rounded-xl border border-[#e6e9e3] bg-white px-3 py-2.5 text-[#869189] sm:w-64">
                  <Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar um sabor..." className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca69f]" />
                </label>
              </div>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${category === item ? "bg-forest text-white" : "bg-white text-[#738078] hover:bg-[#e9f0e5]"}`}>{item}</button>)}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={() => addToCart(product)} />)}
                {visibleProducts.length === 0 && <p className="col-span-full rounded-2xl bg-white p-6 text-center text-sm text-[#738078]">Não encontramos itens disponíveis nessa busca para a unidade selecionada.</p>}
              </div>
              <p className="mt-3 text-[11px] text-[#8b978f]">Preços e disponibilidade podem variar por unidade.</p>
            </div>
            <aside className="space-y-4 lg:sticky lg:top-24">
              <section className="rounded-[24px] bg-white p-5 shadow-soft">
                <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold text-forest">Seu pedido</h2><span className="rounded-full bg-sand px-2.5 py-1 text-xs font-bold text-forest">{cartCount} itens</span></div>
                {cart.length === 0 ? <div className="py-8 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-sand text-forest"><ShoppingBag size={21} /></span><p className="mt-3 text-sm font-semibold text-ink">Seu carrinho está esperando</p><p className="mt-1 text-xs text-[#8a958e]">Adicione um sabor do nosso cardápio.</p></div> : <div className="mt-4 space-y-3">{cart.map((item) => <div key={item.id} className="flex items-center justify-between gap-2 border-b border-[#eef0eb] pb-3"><div className="min-w-0"><p className="truncate text-sm font-semibold text-ink">{item.name}</p><p className="text-xs text-[#87938b]">{money(item.price)} cada</p></div><div className="flex items-center gap-2"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="grid h-7 w-7 place-items-center rounded-full bg-sand text-forest" aria-label={`Remover ${item.name}`}><Minus size={13} /></button><span className="w-4 text-center text-xs font-bold">{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="grid h-7 w-7 place-items-center rounded-full bg-sand text-forest" aria-label={`Adicionar ${item.name}`}><Plus size={13} /></button></div></div>)}</div>}
                <div className="mt-4 border-t border-dashed border-[#dfe5dc] pt-4">
                  <div className="flex items-center justify-between text-sm text-[#738078]"><span>Subtotal</span><span>{money(subtotal)}</span></div>
                  {redemption && <div className="mt-2 flex items-center justify-between text-sm font-semibold text-leaf"><span>Benefício Clube</span><span>− {money(discount)}</span></div>}
                  <div className="mt-3 flex items-center justify-between text-base font-extrabold text-forest"><span>Total</span><span>{money(total)}</span></div>
                </div>
                <div className="mt-4 rounded-2xl bg-[#f6f7f1] p-3">
                  <div className="flex items-center gap-2"><Gift size={16} className="text-clay" /><p className="text-xs font-bold text-forest">Troque seus pontos</p></div>
                  <p className="mt-1 text-[10px] leading-4 text-[#849088]">Resgate um mimo do Clube Mandacaru no pedido de hoje.</p>
                  <div className="mt-2 space-y-1.5">{loyaltyRewards.map((reward) => <button key={reward.id} disabled={points + (redemption?.points || 0) < reward.points || cart.length === 0} onClick={() => toggleReward(reward)} className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[11px] transition ${redemption?.id === reward.id ? "bg-[#e5f1e2] text-leaf" : "bg-white text-ink disabled:opacity-40"}`}><span>{redemption?.id === reward.id ? "✓ " : ""}{reward.name}</span><span className="font-bold">{reward.points} pts</span></button>)}</div>
                </div>
                <button onClick={() => setShowPayment(true)} disabled={!cart.length} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-clay px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#a84931] disabled:cursor-not-allowed disabled:opacity-45">Continuar para pagamento <ArrowRight size={16} /></button>
                <p className="mt-2 text-center text-[10px] text-[#98a29b]">Retirada na unidade · pagamento seguro</p>
              </section>
              {!identitySaved && <button onClick={() => setShowIdentity(true)} className="flex w-full items-center gap-3 rounded-2xl border border-[#e5e9e2] bg-white p-4 text-left hover:border-leaf"><span className="grid h-10 w-10 place-items-center rounded-xl bg-sand text-forest"><Sparkles size={18} /></span><span><span className="block text-sm font-bold text-forest">Ganhe pontos com seu pedido</span><span className="mt-0.5 block text-xs text-[#87938b]">Identificação opcional · saiba por quê</span></span><ChevronRight size={17} className="ml-auto text-[#8b978f]" /></button>}
            </aside>
          </section>
          <section id="my-orders" className="mt-10 rounded-[24px] border border-[#e5e9e2] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-clay">Acompanhe de pertinho</p><h2 className="mt-1 font-display text-2xl font-bold text-forest">Seus pedidos</h2></div><Clock3 size={21} className="text-leaf" /></div>
            {activeOrders.length === 0 ? <p className="mt-4 text-sm text-[#87938b]">Seus pedidos aparecerão aqui assim que você finalizar um.</p> : activeOrders.slice(0, 3).map((order) => <div key={order.id} className="mt-5 rounded-2xl bg-[#f8f8f3] p-4"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-bold text-forest">Pedido {order.id} <span className="font-normal text-[#839087]">· código {order.code}</span></p><p className="mt-1 text-xs text-[#839087]">{order.items.map((item) => `${item.quantity}× ${item.name}`).join(" · ")}</p></div><span className="rounded-full bg-[#e8f2e6] px-3 py-1.5 text-xs font-bold text-leaf">{order.status}</span></div><div className="mt-5 grid grid-cols-3">{orderStatuses.map((status, index) => { const current = orderStatuses.indexOf(order.status); return <div key={status} className="relative text-center"><span className={`relative z-10 mx-auto grid h-7 w-7 place-items-center rounded-full text-xs ${index <= current ? "bg-forest text-white" : "bg-[#e5e9e2] text-[#95a198]"}`}>{index < current ? <Check size={14} /> : index + 1}</span>{index < 2 && <span className={`absolute left-1/2 top-3.5 h-[2px] w-full ${index < current ? "bg-forest" : "bg-[#e5e9e2]"}`} />}<span className="mt-2 block px-1 text-[9px] font-semibold leading-4 text-[#748178] sm:text-[11px]">{status}</span></div>; })}</div></div>)}
          </section>
        </>
      )}
      {showIdentity && <IdentityDialog initial={identityDraft} onClose={() => setShowIdentity(false)} onSave={saveIdentity} />}
      {showPayment && <PaymentGatewayModal onClose={() => setShowPayment(false)} onSuccess={handlePaymentSuccess} />}
    </main>
  );
}

function ProductCard({ product, onAdd }) {
  return <article className="group rounded-[22px] border border-[#e9ece6] bg-white p-3.5 transition hover:-translate-y-0.5 hover:shadow-soft">
    <div className="relative grid h-32 place-items-center overflow-hidden rounded-[16px] bg-sand text-6xl transition group-hover:bg-[#edf2e8]">{product.emoji}{product.tag && <span className="absolute left-2 top-2 rounded-full bg-white/85 px-2 py-1 text-[9px] font-bold text-forest">{product.tag}</span>}</div>
    <div className="px-0.5 pt-3"><p className="text-[9px] font-bold uppercase tracking-[.15em] text-clay">{product.category}</p><h3 className="mt-1 font-display text-base font-bold leading-snug text-forest">{product.name}</h3><p className="mt-1 min-h-10 text-xs leading-5 text-[#7c8981]">{product.description}</p><div className="mt-3 flex items-center justify-between"><span className="font-extrabold text-ink">{money(product.price)}</span><button onClick={onAdd} className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-white transition hover:bg-clay" aria-label={`Adicionar ${product.name}`}><Plus size={18} /></button></div></div>
  </article>;
}

function IdentityDialog({ initial, onClose, onSave }) {
  const [draft, setDraft] = useState(initial || { name: "", cpf: "", email: "" });
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#162b22]/50 p-4" role="dialog" aria-modal="true" aria-labelledby="identity-title"><form onSubmit={(event) => { event.preventDefault(); onSave(draft); }} className="w-full max-w-md rounded-[26px] bg-white p-6 shadow-2xl">
    <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-clay">Opcional · Clube Mandacaru</p><h2 id="identity-title" className="mt-1 font-display text-2xl font-bold text-forest">Identifique seu pedido</h2></div><button type="button" onClick={onClose} aria-label="Fechar" className="rounded-full p-2 text-[#7c8981] hover:bg-sand"><ChevronRight className="rotate-90" size={19} /></button></div>
    <p className="mt-2 text-xs leading-5 text-[#78857d]">Usamos seus dados para vincular pontos ao pedido e enviar atualizações, se você autorizar. Você pode pedir a exclusão a qualquer momento.</p>
    <label className="mt-4 block text-xs font-bold text-ink">Nome (opcional)<input value={draft.name || ""} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className="mt-1.5 w-full rounded-xl border border-[#e4e9e2] px-3 py-3 text-sm outline-none focus:border-leaf" placeholder="Como podemos chamar você?" /></label>
    <label className="mt-3 block text-xs font-bold text-ink">CPF (opcional)<input value={draft.cpf || ""} onChange={(event) => setDraft({ ...draft, cpf: event.target.value })} inputMode="numeric" className="mt-1.5 w-full rounded-xl border border-[#e4e9e2] px-3 py-3 text-sm outline-none focus:border-leaf" placeholder="000.000.000-00" /></label>
    <label className="mt-3 block text-xs font-bold text-ink">E-mail (opcional)<input type="email" value={draft.email || ""} onChange={(event) => setDraft({ ...draft, email: event.target.value })} className="mt-1.5 w-full rounded-xl border border-[#e4e9e2] px-3 py-3 text-sm outline-none focus:border-leaf" placeholder="voce@email.com" /></label>
    <button className="mt-5 w-full rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white">Salvar identificação</button>
    <button type="button" onClick={onClose} className="mt-2 w-full py-2 text-xs font-semibold text-[#89948d]">Continuar sem identificar</button>
  </form></div>;
}
