import { AlertTriangle } from 'lucide-react';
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
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-background shadow-2xl p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-foreground">
              Confirm Yield Sync
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To activate protocol routing, your USDC balance will be synced to the yield vault in
              one transfer. Network fees are covered by the protocol.
            </p>
          </div>
        </div>

        {amountLabel != null && amountLabel !== '' ? (
          <div className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm">
            <span className="text-muted-foreground">Sync amount: </span>
            <span className="font-semibold tabular-nums text-foreground">
              {amountLabel} USDC
            </span>
          </div>
        ) : null}

        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-3 text-sm text-amber-100/90 leading-relaxed">
          <p className="font-medium text-amber-300 mb-1">Note</p>
          <p>
            Phantom may show a standard transfer warning. Please click{' '}
            <span className="font-semibold text-amber-200">&quot;Approve&quot;</span> or{' '}
            <span className="font-semibold text-amber-200">&quot;Proceed&quot;</span> in the
            wallet popup to complete your yield sync.
          </p>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-1">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" onClick={onProceed} className="sm:min-w-[180px]">
            I Understand, Proceed
          </Button>
        </div>
      </div>
    </div>
  );
}
