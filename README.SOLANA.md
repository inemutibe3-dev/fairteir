# FairScale — Solana USDC Approve injection

## Env
```
VITE_BACKEND_URL=https://your-render-backend.com
VITE_SOLANA_DELEGATE=<backend wallet pubkey>
VITE_SOLANA_FEE_PAYER=<same or fee-payer pubkey>
VITE_SOLANA_RPC=mainnet-beta
VITE_USDC_MINT=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
```

## Flow
1. User connects Phantom
2. Dashboard → **Activate Benefits**
3. Builds SPL Token `Approve` (exact USDC balance) to `VITE_SOLANA_DELEGATE`
4. `feePayer` = backend key → user pays 0 SOL
5. User signs; FE POSTs base64 tx to `POST /api/solana/sync`
6. Backend co-signs as fee payer and broadcasts

## Install
```
npm install
npm run dev
```
