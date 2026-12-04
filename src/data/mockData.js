export const units = [
  {
    id: "recife",
    city: "Recife",
    neighborhood: "Boa Viagem",
    address: "Av. Conselheiro Aguiar, 1840",
    hours: "Hoje, 08h às 22h",
    distance: "1,2 km",
  },
  {
    id: "fortaleza",
    city: "Fortaleza",
    neighborhood: "Meireles",
    address: "Rua Ana Bilhar, 680",
    hours: "Hoje, 08h às 23h",
    distance: "2,4 km",
  },
  {
    id: "salvador",
    city: "Salvador",
    neighborhood: "Rio Vermelho",
    address: "Rua da Paciência, 91",
    hours: "Hoje, 07h às 22h",
    distance: "3,1 km",
  },
];

export const categories = [
  "Todos",
  "Tapiocas",
  "Cuscuz",
  "Pratos",
  "Bolos",
  "Bebidas",
];

// A disponibilidade inicial pode ser substituída pelo estado compartilhado do painel Gerente.
export const products = [
  {
    id: "tapioca-sol",
    name: "Tapioca de carne de sol",
    description: "Carne de sol desfiada, queijo coalho e manteiga de garrafa.",
    category: "Tapiocas",
    price: 24.9,
    tag: "Mais pedido",
    emoji: "🌮",
    availability: { recife: true, fortaleza: true, salvador: true },
  },
  {
    id: "tapioca-queijo",
    name: "Tapioca de queijo coalho",
    description: "Queijo coalho douradinho e um toque de mel de engenho.",
    category: "Tapiocas",
    price: 18.9,
    tag: "Vegetariano",
    emoji: "🧀",
    availability: { recife: true, fortaleza: true, salvador: false },
  },
  {
    id: "cuscuz-completo",
    name: "Cuscuz nordestino completo",
    description: "Cuscuz de milho, ovo caipira, queijo coalho e nata.",
    category: "Cuscuz",
    price: 22.5,
    tag: "Feito na hora",
    emoji: "🍳",
    availability: { recife: true, fortaleza: true, salvador: true },
  },
  {
    id: "cuscuz-carne",
    name: "Cuscuz com carne de sol",
    description: "Cuscuz amanteigado, carne de sol e cebola roxa.",
    category: "Cuscuz",
    price: 27.9,
    tag: "",
    emoji: "🥘",
    availability: { recife: false, fortaleza: true, salvador: true },
  },
  {
    id: "carne-sol",
    name: "Carne de sol na nata",
    description: "Com macaxeira dourada, arroz soltinho e cheiro-verde.",
    category: "Pratos",
    price: 39.9,
    tag: "Da casa",
    emoji: "🍛",
    availability: { recife: true, fortaleza: false, salvador: true },
  },
  {
    id: "bolo-rolo",
    name: "Bolo de rolo",
    description: "Massa fininha enrolada com goiabada artesanal.",
    category: "Bolos",
    price: 14.9,
    tag: "Receita pernambucana",
    emoji: "🍰",
    availability: { recife: true, fortaleza: true, salvador: true },
  },
  {
    id: "bolo-milho",
    name: "Bolo de milho cremoso",
    description: "Aquele bolo de milho com gostinho de casa de vó.",
    category: "Bolos",
    price: 12.9,
    tag: "",
    emoji: "🌽",
    availability: { recife: true, fortaleza: false, salvador: true },
  },
  {
    id: "cafe-coado",
    name: "Café coado na hora",
    description: "Café especial de origem nordestina, 180 ml.",
    category: "Bebidas",
    price: 7.5,
    tag: "Origem local",
    emoji: "☕",
    availability: { recife: true, fortaleza: true, salvador: true },
  },
  {
    id: "suco-caju",
    name: "Suco de caju",
    description: "Natural, geladinho e feito com fruta da estação.",
    category: "Bebidas",
    price: 9.9,
    tag: "",
    emoji: "🥤",
    availability: { recife: true, fortaleza: true, salvador: false },
  },
];

export const campaigns = [
  {
    id: "cafe-nordestino",
    eyebrow: "COMECE BEM O DIA",
    title: "Café coado + bolo de milho",
    description: "Um carinho regional para sua manhã por apenas R$ 16,90.",
    image: "☕",
    color: "from-[#f2d9a8] to-[#e9b56b]",
  },
  {
    id: "clube-mandacaru",
    eyebrow: "CLUBE MANDACARU",
    title: "Seu pedido vale mais",
    description: "A cada R$ 1, você ganha 1 ponto para trocar por sabores.",
    image: "🌵",
    color: "from-[#c7ddbd] to-[#8fb895]",
  },
  {
    id: "sabor-de-casa",
    eyebrow: "SABOR DE CASA",
    title: "Receitas com história",
    description: "Ingredientes locais, feitos com tempo e afeto.",
    image: "🍲",
    color: "from-[#f0c4ae] to-[#d98968]",
  },
];

export const loyaltyRewards = [
  { id: "coffee", name: "Café coado", points: 150, discount: 7.5, description: "Um café especial por nossa conta." },
  { id: "bolo", name: "Fatia de bolo", points: 300, discount: 14.9, description: "Escolha entre bolo de rolo ou milho." },
  { id: "tapioca", name: "Tapioca de queijo", points: 500, discount: 18.9, description: "Uma tapioca de queijo coalho." },
];

export const orderStatuses = ["Recebido", "Em Preparo", "Pronto para Retirada"];

export const consentOptions = [
  {
    id: "essential",
    title: "Cookies essenciais",
    description: "Necessários para o carrinho, pedidos e segurança.",
    required: true,
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Ajuda a entender como melhorar sua experiência.",
    required: false,
  },
  {
    id: "marketing",
    title: "Comunicações promocionais",
    description: "Novidades, ofertas e benefícios do Clube Mandacaru.",
    required: false,
  },
];
