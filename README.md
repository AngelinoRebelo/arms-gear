# ARMS — marketplace de Kydex sob encomenda

A ARMS não compra estoque. Liga o cliente a artesãos de coldre e cinto:
pistola + uso → kit compatível → PIX → a oficina produz e envia. Comissão de
curadoria (14–16%) já inclusa no preço.

Não vende arma nem munição.

## Local

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). No rodapé e em `/acesso`
há QR + URL para abrir no celular.

Checkout gera BR Code PIX (chave de demonstração em `.env.example`). A produção
só começa depois do pagamento. Candidatura de oficina em `/para-artesaos`.

## Railway

1. Subir o repo no GitHub
2. New Project → Deploy from GitHub
3. Variáveis: `PIX_KEY`, `PIX_MERCHANT`, `PIX_CITY`
4. Porta 3000 (o `Dockerfile` já expõe)

## Stack

Next.js 16 · Tailwind 4 · catálogo sob encomenda em TypeScript · carrinho no
navegador · pedidos em `data/orders.json` · candidaturas em
`data/applications.json`
