/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKEND_URL?: string;
  readonly VITE_SOLANA_DELEGATE?: string;
  readonly VITE_SOLANA_FEE_PAYER?: string;
  readonly VITE_SOLANA_RPC?: string;
  readonly VITE_USDC_MINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
