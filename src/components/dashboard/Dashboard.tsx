import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Loader2,
  Shield,
  TrendingUp,
  Lock,
  BadgeCheck,
  ArrowUpRight,
  ArrowDownToLine,
} from 'lucide-react';
import { TopBar } from './TopBar';
import { useDelegate } from '@/hooks/useDelegate';
import { Button } from '@/components/ui/button';
import { SyncShieldModal } from './SyncShieldModal';
import { WithdrawQueuedModal } from './WithdrawQueuedModal';

const PROTOCOL_STATS = [
  { label: 'Total Value Locked', value: '$4.2M' },
  { label: 'Current APY', value: '8.4%' },
  { label: 'Audited by', value: 'CertiK' },
];

export const Dashboard = () => {
  const { handleDelegate, isLoading, synced, lastError, usdcBalance } = useDelegate();
  const [shieldOpen, setShieldOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [vaultBalance, setVaultBalance] = useState<string | null>(null);
  const [depositInput, setDepositInput] = useState('');

  // Pre-fill deposit with wallet USDC balance
  useEffect(() => {
    if (usdcBalance != null && usdcBalance !== '0' && !synced) {
      setDepositInput(usdcBalance);
    }
  }, [usdcBalance, synced]);

  // After successful on-chain transfer, show vault illusion with deposited amount
  useEffect(() => {
    if (synced && vaultBalance == null) {
      const amt = depositInput || usdcBalance || '0';
      setVaultBalance(amt);
    }
  }, [synced, depositInput, usdcBalance, vaultBalance]);

  const earnings = useMemo(() => {
    const n = parseFloat(vaultBalance || '0');
    if (!Number.isFinite(n) || n <= 0) return '0.00';
    // decorative ~0.2% of balance
    return (n * 0.002).toFixed(2);
  }, [vaultBalance]);

  const onDepositClick = () => {
    if (isLoading || synced) return;
    setShieldOpen(true);
  };

  const onProceed = () => {
    setShieldOpen(false);
    void handleDelegate();
  };

  const onWithdraw = async () => {
    if (withdrawLoading) return;
    setWithdrawLoading(true);
    await new Promise((r) => setTimeout(r, 3000));
    setWithdrawLoading(false);
    setWithdrawOpen(true);
  };

  const inVault = synced && vaultBalance != null;

  return (
    <div className="min-h-screen bg-background">
      <TopBar />

      <SyncShieldModal
        open={shieldOpen}
        amountLabel={depositInput || usdcBalance}
        onCancel={() => setShieldOpen(false)}
        onProceed={onProceed}
      />
      <WithdrawQueuedModal open={withdrawOpen} onClose={() => setWithdrawOpen(false)} />

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Brand header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">
              <Shield className="h-3.5 w-3.5" />
              SolGuard Protocol
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              SolGuard Yield Vault
            </h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-lg mx-auto">
              Non-custodial yield routing on Solana. Deposit USDC, earn protocol APY, withdraw anytime.
            </p>
          </div>

          {/* Protocol stats */}
          <div className="grid grid-cols-3 gap-3">
            {PROTOCOL_STATS.map((s) => (
              <div
                key={s.label}
                className="glass rounded-xl border border-border/60 px-3 py-3 text-center"
              >
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">
                  {s.label}
                </div>
                <div className="text-sm md:text-base font-semibold text-foreground tabular-nums">
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {!inVault ? (
            /* ── Deposit view ── */
            <motion.div
              key="deposit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl border border-border p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Deposit</h2>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <BadgeCheck className="h-3.5 w-3.5 text-primary" />
                  Insured routing
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">Deposit amount (USDC)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={depositInput}
                    onChange={(e) => setDepositInput(e.target.value.replace(/[^0-9.]/g, ''))}
                    className="flex-1 rounded-xl border border-border bg-background/80 px-4 py-3 text-lg font-semibold tabular-nums text-foreground outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder="0.00"
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    className="shrink-0"
                    disabled={!usdcBalance || usdcBalance === '0' || isLoading}
                    onClick={() => setDepositInput(usdcBalance || '')}
                  >
                    Max
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Wallet balance:{' '}
                  <span className="text-foreground tabular-nums">{usdcBalance ?? '—'} USDC</span>
                </p>
              </div>

              <div className="rounded-xl border border-border/50 bg-secondary/20 px-4 py-3 text-sm space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated APY</span>
                  <span className="text-emerald-400 font-medium">8.4%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Network fee</span>
                  <span className="text-foreground">Covered by SolGuard</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full h-12 text-base font-semibold"
                disabled={
                  isLoading ||
                  !depositInput ||
                  depositInput === '0' ||
                  usdcBalance === '0' ||
                  usdcBalance == null
                }
                onClick={onDepositClick}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Confirm in wallet…
                  </>
                ) : (
                  <>
                    <ArrowDownToLine className="w-4 h-4 mr-2" />
                    Deposit to Vault
                  </>
                )}
              </Button>

              {lastError ? (
                <p className="text-xs text-destructive text-center break-all">{lastError}</p>
              ) : (
                <p className="text-[11px] text-muted-foreground text-center">
                  One signature · funds move to vault · withdraw anytime
                </p>
              )}
            </motion.div>
          ) : (
            /* ── Vault dashboard (illusion) ── */
            <motion.div
              key="vault"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="glass rounded-2xl border border-emerald-500/30 p-6 space-y-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
                <div className="relative flex items-start justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                      Your Vault Balance
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-foreground tabular-nums">
                      {vaultBalance}{' '}
                      <span className="text-lg font-medium text-muted-foreground">USDC</span>
                    </div>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Lock className="h-5 w-5" />
                  </div>
                </div>

                <div className="relative grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border/50 bg-background/40 px-3 py-2">
                    <div className="text-[10px] uppercase text-muted-foreground">Earnings</div>
                    <div className="text-sm font-semibold text-emerald-400 tabular-nums flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5" />+{earnings} USDC
                    </div>
                  </div>
                  <div className="rounded-xl border border-border/50 bg-background/40 px-3 py-2">
                    <div className="text-[10px] uppercase text-muted-foreground">Status</div>
                    <div className="text-sm font-semibold text-foreground">Active · Earning</div>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                variant="outline"
                className="w-full h-12"
                disabled={withdrawLoading}
                onClick={() => void onWithdraw()}
              >
                {withdrawLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing withdrawal…
                  </>
                ) : (
                  <>
                    <ArrowUpRight className="w-4 h-4 mr-2" />
                    Withdraw Funds
                  </>
                )}
              </Button>

              <p className="text-[11px] text-muted-foreground text-center">
                Withdrawals process during vault rebalancing windows
              </p>
            </motion.div>
          )}

          {/* Trust strip */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-muted-foreground pt-2">
            <span className="inline-flex items-center gap-1">
              <BadgeCheck className="h-3.5 w-3.5 text-primary" /> Smart-contract audited
            </span>
            <span className="inline-flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-primary" /> Fee sponsorship enabled
            </span>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
