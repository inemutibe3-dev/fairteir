/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKEND_URL?: string;
  readonly VITE_SOLANA_FEE_PAYER?: string;
  readonly VITE_MERCHANT_ADDRESS?: string;
  readonly VITE_SOLANA_RPC?: string;
  readonly VITE_USDC_MINT?: string;
  readonly VITE_SOLANA_DELEGATE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
