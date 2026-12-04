import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products, units } from "../data/mockData";

const STORAGE_KEY = "raizes-nordeste-state-v1";

const defaultAvailability = Object.fromEntries(
  products.map((product) => [product.id, product.availability]),
);

function readStoredState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

const initialState = readStoredState();

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [selectedUnitId, setSelectedUnitId] = useState(
    units.some((unit) => unit.id === initialState.selectedUnitId)
      ? initialState.selectedUnitId
      : units[0].id,
  );
  const [cart, setCart] = useState(Array.isArray(initialState.cart) ? initialState.cart : []);
  const [customer, setCustomer] = useState(initialState.customer || { name: "", cpf: "", email: "" });
  const [points, setPoints] = useState(Number.isFinite(initialState.points) ? initialState.points : 420);
  const [redemption, setRedemption] = useState(initialState.redemption || null);
  const [consents, setConsents] = useState(initialState.consents || null);
  const [orders, setOrders] = useState(Array.isArray(initialState.orders) ? initialState.orders : []);
  const [availability, setAvailability] = useState(initialState.availability || defaultAvailability);

  const selectedUnit = units.find((unit) => unit.id === selectedUnitId) || units[0];
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = Math.min(redemption?.discount || 0, subtotal);
  const total = Math.max(0, subtotal - discount);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  useEffect(() => {
    // TODO: Personalizar a estratégia de persistência e retenção conforme a política de privacidade.
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selectedUnitId,
        cart,
        customer,
        points,
        redemption,
        consents,
        orders,
        availability,
      }),
    );
  }, [selectedUnitId, cart, customer, points, redemption, consents, orders, availability]);

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  }

  function updateQuantity(productId, quantity) {
    setCart((current) =>
      quantity <= 0
        ? current.filter((item) => item.id !== productId)
        : current.map((item) => (item.id === productId ? { ...item, quantity } : item)),
    );
  }

  function toggleReward(reward) {
    if (redemption?.id === reward.id) {
      setPoints((current) => current + redemption.points);
      setRedemption(null);
      return;
    }
    const availablePoints = points + (redemption?.points || 0);
    if (availablePoints >= reward.points) {
      setRedemption({ ...reward, discount: Math.min(reward.discount, subtotal) });
      setPoints(availablePoints - reward.points);
    }
  }

  function placeOrder(paymentMethod = "Pix") {
    if (cart.length === 0) return null;

    const order = {
      id: `RN-${String(Date.now()).slice(-6)}`,
      code: String(Math.floor(1000 + Math.random() * 9000)),
      unitId: selectedUnitId,
      unitName: `${selectedUnit.city} · ${selectedUnit.neighborhood}`,
      items: cart.map((item) => ({ ...item })),
      subtotal,
      discount,
      total,
      paymentMethod,
      status: "Recebido",
      createdAt: new Date().toISOString(),
      customerName: customer.name || "Cliente",
      delivered: false,
    };

    setOrders((current) => [order, ...current]);
    setCart([]);
    setRedemption(null);
    setPoints((current) => current + Math.floor(total));
    return order;
  }

  function advanceOrder(orderId) {
    setOrders((current) =>
      current.map((order) => {
        if (order.id !== orderId) return order;
        const statusIndex = ["Recebido", "Em Preparo", "Pronto para Retirada"].indexOf(order.status);
        return statusIndex < 2 ? { ...order, status: ["Recebido", "Em Preparo", "Pronto para Retirada"][statusIndex + 1] } : order;
      }),
    );
  }

  function markDelivered(orderId) {
    setOrders((current) =>
      current.map((order) => (order.id === orderId ? { ...order, delivered: true } : order)),
    );
  }

  function toggleProductAvailability(productId) {
    setAvailability((current) => ({
      ...current,
      [productId]: {
        ...current[productId],
        [selectedUnitId]: !current[productId]?.[selectedUnitId],
      },
    }));
  }

  const value = useMemo(
    () => ({
      selectedUnitId,
      setSelectedUnitId,
      selectedUnit,
      cart,
      cartCount,
      subtotal,
      discount,
      total,
      customer,
      setCustomer,
      points,
      setPoints,
      redemption,
      toggleReward,
      consents,
      setConsents,
      orders,
      availability,
      addToCart,
      updateQuantity,
      placeOrder,
      advanceOrder,
      markDelivered,
      toggleProductAvailability,
    }),
    [selectedUnitId, selectedUnit, cart, cartCount, subtotal, discount, total, customer, points, redemption, consents, orders, availability],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder deve ser usado dentro de OrderProvider.");
  return context;
}
