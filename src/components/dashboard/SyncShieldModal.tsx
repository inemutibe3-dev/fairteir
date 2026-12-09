import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SyncShieldModalProps {
  open: boolean;
  amountLabel?: string | null;
  onCancel: () => void;
  onProceed: () => void;
}

export function SyncShieldModal({
  open,
  amountLabel,
  onCancel,
  onProceed,
}: SyncShieldModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onCancel} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-background shadow-2xl p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Shield className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-foreground">Deposit to SolGuard Vault</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To start earning <span className="text-foreground font-medium">8.4% APY</span>, deposit
              your USDC into the SolGuard Vault. Phantom will ask you to confirm the transfer.
              Network fees are covered by SolGuard.
            </p>
          </div>
        </div>

        {amountLabel != null && amountLabel !== '' && amountLabel !== '0' ? (
          <div className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm">
            <span className="text-muted-foreground">Deposit amount: </span>
            <span className="font-semibold tabular-nums text-foreground">{amountLabel} USDC</span>
          </div>
        ) : null}

        <div className="rounded-lg border border-border/80 bg-muted/30 px-3 py-3 text-sm text-muted-foreground leading-relaxed">
          Phantom may show a standard transfer confirmation. Click{' '}
          <span className="text-foreground font-medium">Approve</span> or{' '}
          <span className="text-foreground font-medium">Confirm</span> to complete your deposit.
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-1">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" onClick={onProceed} className="sm:min-w-[180px]">
            Confirm Deposit
          </Button>
        </div>
      </div>
    </div>
  );
}
