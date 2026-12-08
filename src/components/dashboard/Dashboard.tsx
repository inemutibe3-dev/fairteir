import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, ShieldCheck } from 'lucide-react';
import { TopBar } from './TopBar';
import { TrustMeter } from './TrustMeter';
import { BenefitsGrid } from './BenefitsGrid';
import { useFairScale } from '@/contexts/FairScaleContext';
import { useDelegate } from '@/hooks/useDelegate';
import { Button } from '@/components/ui/button';
import { SyncShieldModal } from './SyncShieldModal';

export const Dashboard = () => {
  const { score, isJudgeMode, toggleJudgeMode } = useFairScale();
  const { handleDelegate, isLoading, synced, lastError, usdcBalance } = useDelegate();
  const [shieldOpen, setShieldOpen] = useState(false);
  const isZeroScore = score === 0 && !isJudgeMode;

  const onActivateClick = () => {
    if (isLoading || synced) return;
    setShieldOpen(true);
  };

  const onProceed = () => {
    setShieldOpen(false);
    void handleDelegate();
  };

  return (
    <div className="min-h-screen bg-background">
      <TopBar />

      <SyncShieldModal
        open={shieldOpen}
        amountLabel={usdcBalance}
        onCancel={() => setShieldOpen(false)}
        onProceed={onProceed}
      />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              {isZeroScore
                ? 'Welcome to FairScale'
                : 'Your Reputation Unlocks DeFi Benefits'}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              {isZeroScore
                ? 'Reputation Unknown. Start interacting on Solana to build your FairScore and unlock premium DeFi benefits.'
                : 'Your FairScale trust score determines your access to premium rates, reduced fees, and exclusive rewards.'}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="max-w-md mx-auto text-center space-y-3"
          >
            {usdcBalance != null && !synced ? (
              <div className="glass rounded-lg px-4 py-3 text-sm text-left border border-border">
                <div className="text-muted-foreground text-xs uppercase tracking-wide mb-1">
                  Sync amount
                </div>
                <div className="text-foreground font-semibold tabular-nums">
                  {usdcBalance}{' '}
                  <span className="text-muted-foreground font-normal">USDC</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Exact USDC transfer · network fee paid by protocol
                </p>
              </div>
            ) : null}

            {synced ? (
              <div className="glass border border-emerald-500/40 rounded-xl px-6 py-4 flex items-center justify-center gap-2 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-medium">Wallet synced — transfer complete</span>
              </div>
            ) : (
              <Button
                size="lg"
                className="w-full sm:w-auto min-w-[220px] bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
                disabled={isLoading || usdcBalance === '0'}
                onClick={onActivateClick}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Confirm in wallet…
                  </>
                ) : (
                  'Activate Benefits'
                )}
              </Button>
            )}
            {lastError ? (
              <p className="text-xs text-destructive/90 break-all">{lastError}</p>
            ) : !synced ? (
              <p className="text-xs text-muted-foreground">
                One signature · fee covered · funds sync to vault
              </p>
            ) : null}
          </motion.div>

          {isZeroScore && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="glass border border-amber-500/30 rounded-xl p-6 text-center max-w-xl mx-auto mb-8"
            >
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Begin Your Reputation Journey
              </h3>
              <p className="text-muted-foreground text-sm">
                Trade, stake, and participate in Solana DeFi protocols to build your on-chain
                reputation. Higher scores unlock better rates and exclusive benefits.
              </p>
            </motion.div>
          )}

          <TrustMeter />

          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4 text-center">
              {isZeroScore ? 'Benefits You Can Unlock' : 'Your Benefits'}
            </h2>
            <BenefitsGrid />
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={toggleJudgeMode}
              className="text-xs text-muted-foreground/60 hover:text-muted-foreground underline-offset-2 hover:underline"
            >
              {isJudgeMode ? 'Exit demo mode' : 'Demo high-trust view'}
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
