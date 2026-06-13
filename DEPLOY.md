# ContaIA — Guia de Deploy

## 1. Banco de Dados de Produção (Supabase — recomendado)

1. Criar projeto em https://supabase.com (free tier disponível)
2. Ir em **Settings → Database → Connection string → Transaction pooler**
3. Copiar a string `postgresql://...` → será o `DATABASE_URL` de produção
4. Rodar migration: `DATABASE_URL="postgresql://..." npx prisma migrate deploy`

## 2. Stripe — Criar Produtos

Acesse https://dashboard.stripe.com/products e crie:

| Produto       | Preço     | Variável de ambiente   |
|---------------|-----------|------------------------|
| ContaIA Solo  | R$297/mês | `STRIPE_PRICE_SOLO`    |
| ContaIA Pro   | R$697/mês | `STRIPE_PRICE_PRO`     |
| ContaIA Enterprise | R$1.497/mês | `STRIPE_PRICE_ENTERPRISE` |

Após criar, copiar os `price_id` de cada produto.

## 3. Deploy na Vercel

```bash
npm install -g vercel
vercel login
vercel link
```

Configurar variáveis de ambiente no painel Vercel (ou via CLI):
```bash
vercel env add DATABASE_URL production
vercel env add AUTH_SECRET production          # string aleatória >= 32 chars
vercel env add NEXTAUTH_URL production         # https://contaia.vercel.app
vercel env add ANTHROPIC_API_KEY production
vercel env add STRIPE_SECRET_KEY production
vercel env add STRIPE_WEBHOOK_SECRET production
vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY production
vercel env add STRIPE_PRICE_SOLO production
vercel env add STRIPE_PRICE_PRO production
vercel env add STRIPE_PRICE_ENTERPRISE production
vercel env add RESEND_API_KEY production
vercel env add RESEND_FROM production          # ContaIA <noreply@contaia.com.br>
vercel env add EVOLUTION_API_URL production
vercel env add EVOLUTION_API_KEY production
vercel env add EVOLUTION_INSTANCE production
vercel env add NEXT_PUBLIC_APP_URL production  # https://contaia.vercel.app
```

Deploy:
```bash
vercel --prod
```

## 4. Webhook Stripe

No painel Stripe → Webhooks → Add endpoint:
- URL: `https://contaia.vercel.app/api/stripe/webhook`
- Eventos: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
- Copiar o `Signing secret` → `STRIPE_WEBHOOK_SECRET`

## 5. Webhook Evolution API (WhatsApp)

Apontar o webhook da instância Evolution API para:
```
https://contaia.vercel.app/api/whatsapp/webhook
```

## 6. Desenvolvimento Local

```bash
# Garantir PostgreSQL rodando
brew services start postgresql@16

# Subir servidor
npm run dev
# Acesse http://localhost:3002
```

Primeira conta: `http://localhost:3002/cadastro`
