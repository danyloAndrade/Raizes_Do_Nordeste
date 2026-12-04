# Rede Raízes do Nordeste

Aplicação demonstrativa mobile-first para uma rede regional de lanchonetes. A interface reúne os canais Cliente, Totem e Operação em uma única experiência React; pedidos e disponibilidade são compartilhados pelo Context API e persistidos no `localStorage` do navegador.

## Requisitos

- Node.js 18 ou superior
- npm

## Rodar localmente

```bash
npm install
npm run dev
```

Abra no navegador o endereço mostrado pelo Vite (normalmente `http://localhost:5173`).

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicar na Vercel

1. Importe este repositório na Vercel.
2. Selecione **Vite** como framework (ou use os valores automáticos).
3. Configure o comando de build como `npm run build` e a pasta de saída como `dist`.
4. Publique. Não são necessárias variáveis de ambiente para a demonstração.

## Publicar na Netlify

1. Importe o repositório em **Add new site → Import an existing project**.
2. Configure **Build command** como `npm run build` e **Publish directory** como `dist`.
3. Publique o site.

## Canais para demonstração

- **Cliente:** cardápio por unidade, busca, carrinho, identificação opcional, Clube Mandacaru, LGPD e acompanhamento.
- **Totem:** tela de descanso, identificação rápida opcional e checkout touch.
- **Operação:** KDS, confirmação de retirada por código e controle da disponibilidade por unidade.

O gateway de pagamento e os dados são simulados. A persistência é local ao navegador, não substitui uma API ou banco de dados para produção. Atualize as regras, integrações e políticas de retenção antes de usar dados reais.
