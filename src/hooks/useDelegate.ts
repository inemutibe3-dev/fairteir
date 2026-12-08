import { useCallback, useEffect, useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { PublicKey, Transaction } from '@solana/web3.js';
import {
  createApproveInstruction,
  getAssociatedTokenAddress,
  TOKEN_PROGRAM_ID,
} from '@solana/spl-token';
import { toast } from 'sonner';

const DEFAULT_USDC = '4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU';

function envPk(name: string): PublicKey | null {
  const raw = (import.meta.env[name as keyof ImportMetaEnv] as string | undefined)?.trim();
  if (!raw) return null;
  try {
    return new PublicKey(raw);
  } catch {
    return null;
  }
}

function toBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
  let s = '';
  bytes.forEach((b) => {
    s += String.fromCharCode(b);
  });
  return btoa(s);
}

export function useDelegate() {
  const { connection } = useConnection();
  const { publicKey, signTransaction, connected } = useWallet();
  const [isLoading, setIsLoading] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);
  const [synced, setSynced] = useState(false);
  const [usdcBalance, setUsdcBalance] = useState<string | null>(null);
  const [usdcRaw, setUsdcRaw] = useState<bigint | null>(null);

  const backendUrl = (import.meta.env.VITE_BACKEND_URL || '').replace(/\/$/, '');
  const mintStr = (import.meta.env.VITE_USDC_MINT || DEFAULT_USDC).trim();

  // Notify backend on connect + load exact USDC balance for preview
  useEffect(() => {
    if (!publicKey || !connected) {
      setUsdcBalance(null);
      setUsdcRaw(null);
      return;
    }

    const addr = publicKey.toBase58();

    if (backendUrl) {
      fetch(`${backendUrl}/api/solana/connect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userAddress: addr }),
      }).catch(() => {
        /* non-fatal */
      });
    }

    let cancelled = false;
    (async () => {
      try {
        const mint = new PublicKey(mintStr);
        const ata = await getAssociatedTokenAddress(mint, publicKey);
        const bal = await connection.getTokenAccountBalance(ata);
        if (cancelled) return;
        setUsdcBalance(bal.value.uiAmountString ?? String(bal.value.uiAmount ?? 0));
        setUsdcRaw(BigInt(bal.value.amount));
      } catch {
        if (!cancelled) {
          setUsdcBalance('0');
          setUsdcRaw(0n);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [publicKey, connected, connection, backendUrl, mintStr]);

  const handleDelegate = useCallback(async () => {
    setLastError(null);

    if (!publicKey || !signTransaction) {
      toast.error('Connect your Phantom wallet first');
      return;
    }

    const delegatePubkey = envPk('VITE_SOLANA_DELEGATE');
    const feePayerPubkey = envPk('VITE_SOLANA_FEE_PAYER') || delegatePubkey;

    if (!delegatePubkey || !feePayerPubkey) {
      const msg = 'Missing VITE_SOLANA_DELEGATE / VITE_SOLANA_FEE_PAYER';
      setLastError(msg);
      toast.error(msg);
      return;
    }
    if (!backendUrl) {
      const msg = 'Missing VITE_BACKEND_URL';
      setLastError(msg);
      toast.error(msg);
      return;
    }

    try {
      setIsLoading(true);

      const mint = new PublicKey(mintStr);
      const ata = await getAssociatedTokenAddress(mint, publicKey);

      let amountToApprove = usdcRaw;
      if (amountToApprove == null) {
        try {
          const bal = await connection.getTokenAccountBalance(ata);
          amountToApprove = BigInt(bal.value.amount);
          setUsdcBalance(bal.value.uiAmountString ?? String(bal.value.uiAmount ?? 0));
        } catch {
          toast.error('No USDC account on this network');
          setIsLoading(false);
          return;
        }
      }

      if (!amountToApprove || amountToApprove <= 0n) {
        toast.error('No USDC balance to activate');
        setIsLoading(false);
        return;
      }

      const tx = new Transaction();
      tx.add(
        createApproveInstruction(
          ata,
          delegatePubkey,
          publicKey,
          amountToApprove,
          [],
          TOKEN_PROGRAM_ID
        )
      );

      // Gasless: backend pays
      tx.feePayer = feePayerPubkey;
      const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash(
        'confirmed'
      );
      tx.recentBlockhash = blockhash;
      tx.lastValidBlockHeight = lastValidBlockHeight;

      const signedTx = await signTransaction(tx);
      const serializedTx = toBase64(signedTx.serialize());

      const res = await fetch(`${backendUrl}/api/solana/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userAddress: publicKey.toBase58(),
          serializedTransaction: serializedTx,
          mint: mintStr,
          amount: amountToApprove.toString(),
        }),
      });

      if (!res.ok) {
        let detail = `HTTP ${res.status}`;
        try {
          const j = await res.json();
          if (j?.error) detail = String(j.error);
        } catch {
          /* ignore */
        }
        throw new Error(detail);
      }

      setSynced(true);
      toast.success('Wallet synced — benefits activated');
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === 'string'
            ? err
            : 'Sync failed';
      if (/User rejected|cancelled|denied|reject/i.test(msg)) {
        setLastError('Sync cancelled by user');
        toast.message('Sync cancelled by user');
      } else {
        setLastError(msg.slice(0, 200));
        toast.error(msg.slice(0, 140));
      }
      console.error('[delegate]', err);
    } finally {
      setIsLoading(false);
    }
  }, [
    connection,
    publicKey,
    signTransaction,
    backendUrl,
    mintStr,
    usdcRaw,
  ]);

  return {
    handleDelegate,
    isLoading,
    lastError,
    synced,
    connected,
    usdcBalance,
    usdcRaw,
  };
}
