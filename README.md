# ⚡ NEXUS Store — Plataforma de E-Commerce Full-Stack & Dashboard Admin

<div align="center">

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443e38?style=for-the-badge&logo=react&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
[![Live Demo](https://img.shields.io/badge/DEMO_ONLINE-ACESSAR_APLICAÇÃO-6366F1?style=for-the-badge&logo=vercel&logoColor=white)](https://ecommerce-platform-beta-lyart.vercel.app/)

<p align="center">
  <strong>Plataforma moderna de comércio eletrônico com arquitetura Full-Stack, design system luxuoso (Dark Mode Glassmorphism), carrinho lateral reativo com Zustand, fluxo de checkout com simulação de PIX & Cartão, e painel administrativo completo para gestão de produtos e pedidos.</strong>
</p>

### 🔗 **[👉 Clique aqui para acessar a demonstração ao vivo (Live Demo)](https://ecommerce-platform-beta-lyart.vercel.app/)**

</div>

---

## 🌟 Destaques do Projeto

### 🛒 1. Vitrine Pública (Storefront & Prompt 1)
- **Design System Dark Luxury**: Estilização com Tailwind CSS, micro-animações, sombras brilhantes (*glow effects*) e tipografia moderna *Plus Jakarta Sans*.
- **Busca em Tempo Real com Autocomplete**: Pesquisa instantânea com dropdown de sugestões rápidas e filtros dinâmicos.
- **Filtros Avançados & Ordenação**:
  - Filtro lateral por categorias (Áudio, Wearables, Periféricos, Fotografia, Casa Inteligente, etc.).
  - Slider de faixa de preço em tempo real.
  - Alternador para exibir apenas produtos em estoque.
  - Ordenação por relevância, menor preço, maior preço, avaliações e novidades.
- **Card de Produtos Interativo**: Efeito de zoom suave na foto, badges de desconto (*-15% OFF*), avisos de estoque baixo (*"Apenas 4 restantes!"*), avaliação por estrelas, botão de visualização rápida e ação instantânea de adicionar ao carrinho.
- **Modal de Detalhes do Produto**: Galeria com miniaturas selecionáveis, especificações técnicas detalhadas, parcelamento calculado em tempo real, avaliações de clientes e botão "Comprar Agora".

### 🛍️ 2. Carrinho Lateral Deslizante (Slide-over Cart & Prompt 1)
- **Gerenciamento Global via Zustand**: Estado reativo com persistência automática no `localStorage`.
- **Slide-over Drawer Suave**: Abertura lateral fluida com backdrop blur.
- **Controle de Quantidade (+ / -)** e remoção de itens em tempo real.
- **Medidor de Frete Grátis**: Barra de progresso interativa calculando o valor restante para entrega gratuita.
- **Motor de Cupons de Desconto**: Validação instantânea de cupons (ex: `BEMVINDO10`, `TECH20`, `FRETEGRATIS`).
- **Resumo Financeiro Automático**: Cálculo imediato de Subtotal, Desconto, Frete e Total.

### 💳 3. Fluxo de Checkout & Pagamento
- **Etapa 1 — Entrega**: Formulário de endereço com preenchimento automático de CEP.
- **Etapa 2 — Pagamento Interativo**:
  - **PIX Instantâneo**: Desconto extra de 5%, geração de QR Code dinâmico, código Pix Copia e Cola e cronômetro de expiração.
  - **Cartão de Crédito**: Formulário com seleção de parcelas de 1x até 12x sem juros.
  - **Boleto Bancário**: Opção tradicional com prazo de compensação.
- **Etapa 3 — Confirmação**: Efeito de confetes festivos (*canvas-confetti*), número do pedido, código de rastreamento e resumo de itens.

### 📊 4. Painel de Controle Administrativo (Admin Dashboard & Prompt 2)
- **Barra Lateral de Navegação (AdminSidebar)**: Acesso às abas de Métricas, Produtos, Pedidos e Configurações.
- **Cards de Métricas (KPIs)**: Faturamento Total, Quantidade de Pedidos, Ticket Médio e Produtos em Baixo Estoque.
- **Gráficos de Vendas & Distribuição**: Comparativo mensal de faturamento e divisão por meios de pagamento (PIX vs Cartão).
- **Gestão de Produtos (CRUD Completo)**:
  - Tabela estilizada com Foto, Nome, Categoria, Preço em R$, Badge de Estoque e Ações (Editar e Deletar).
  - Modal com formulário de cadastro/edição com validação de campos e seletor rápido de fotos demonstrativas de alta resolução.
  - Confirmação de exclusão com alerta seguro e botão de restauração do catálogo padrão.
- **Gestão de Pedidos**:
  - Listagem com cliente, data, valor e **seletor dinâmico de status** (*Pendente, Pago, Em Preparação, Enviado, Entregue, Cancelado*).
  - Modal de visualização detalhada com endereço e itens do pedido.
- **Proteção de Rotas**: Validação condicional onde apenas usuários com `role === 'ADMIN'` acessam o painel.

---

## 🏗️ Estrutura de Arquivos do Repositório

```
ecommerce-platform/
├── client/                     # Front-End (React 18 + Vite + TypeScript + Tailwind CSS)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/             # Badge, Modal, Skeleton, ToastContainer
│   │   │   ├── layout/         # Navbar, Footer, CartDrawer
│   │   │   ├── storefront/     # HeroBanner, ProductCard, ProductGrid, ProductDetailModal
│   │   │   ├── checkout/       # CheckoutModal (PIX + Cartão + Sucesso)
│   │   │   └── admin/          # AdminSidebar, MetricCards, SalesChart, ProductTable, ProductFormModal, OrderTable
│   │   ├── store/              # Zustand Stores (useCartStore, useProductStore, useOrderStore, useAuthStore, useToastStore)
│   │   ├── types/              # Definições TypeScript
│   │   ├── utils/              # Formatadores de moeda (BRL) e datas
│   │   ├── data/               # Seed inicial com produtos realistas
│   │   ├── pages/              # StorefrontPage, AdminPage
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
├── server/                     # Back-End Scaffold (Node.js + Express + Prisma + TypeScript)
│   ├── src/
│   │   ├── controllers/        # productController, orderController, authController
│   │   ├── routes/             # productRoutes, orderRoutes, authRoutes
│   │   └── server.ts
│   ├── prisma/
│   │   └── schema.prisma       # Schema PostgreSQL com User, Product, Order, OrderItem
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
└── roadmap.md                  # Especificação original do projeto
```

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js** (v18 ou superior)
- **npm** ou **yarn**

### 1. Clonar o repositório
```bash
git clone https://github.com/seu-usuario/ecommerce-platform.git
cd ecommerce-platform
```

### 2. Executar o Front-End (Client)
```bash
cd client
npm install
npm run dev
```
O projeto estará acessível em: `http://localhost:5173`

### 3. (Opcional) Executar o Back-End (Server)
```bash
cd ../server
npm install
# Para conectar a um banco PostgreSQL:
# cp .env.example .env
# npx prisma generate
npm run dev
```

---

## ☁️ Deploy na Vercel & Demonstração Online

> 🚀 **Aplicação publicada em produção:** [https://ecommerce-platform-beta-lyart.vercel.app/](https://ecommerce-platform-beta-lyart.vercel.app/)

O projeto está 100% configurado para a Vercel através dos arquivos `vercel.json` e `.gitignore`.

### Opção 1: Importar Diretamente do GitHub (Recomendado)
1. Suba o repositório para o seu **GitHub**.
2. Acesse [vercel.com/new](https://vercel.com/new) e selecione o repositório.
3. A Vercel detectará automaticamente as configurações do `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `cd client && npm install && npm run build` (ou padrão)
   - **Output Directory**: `client/dist`
4. Clique em **Deploy**! A aplicação será publicada em poucos segundos com suporte completo a SPA routing.

### Opção 2: Deploy via Vercel CLI
```bash
# Na raiz do projeto:
npx vercel
# Para publicar em produção:
npx vercel --prod
```

---

## 🔑 Credenciais e Alternância de Demonstração

O projeto inclui um **alternador de perfil em 1 clique** no menu de usuário da Navbar:
- **Administrador**: Alexandre Silva (`admin@nexus.com`) — Acesso total ao Dashboard Admin, criação de produtos e alteração de pedidos.
- **Cliente**: Camila Duarte (`camila@cliente.com`) — Experiência do consumidor com navegação, carrinho e checkout.

---

## 🏷️ Cupons de Desconto para Testar no Carrinho

- `BEMVINDO10` — 10% de desconto na compra
- `TECH20` — 20% de desconto em compras acima de R$ 1.000
- `FRETEGRATIS` — 5% de desconto extra + Frete Grátis

---

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.
