# ARMS — acessórios de arma e tiro

Loja própria de coldres, cintos, calças táticas, meias e o resto do loadout.
O diferencial é o montador: pistola + missão (EDC, stand, duty, IPSC) = kit compatível.

Não vende arma nem munição.

## Local

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). No rodapé e em `/acesso` há QR + URL para abrir no celular.

Checkout gera BR Code PIX (chave de demonstração em `.env.example`).

## Railway

1. Subir o repo no GitHub
2. New Project → Deploy from GitHub
3. Variáveis: `PIX_KEY`, `PIX_MERCHANT`, `PIX_CITY`
4. Porta 3000 (o `Dockerfile` já expõe)

## Stack

Next.js 16 · Tailwind 4 · catálogo curado em TypeScript · carrinho no navegador · pedidos em `data/orders.json`
