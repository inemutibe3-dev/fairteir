import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WithdrawQueuedModalProps {
  open: boolean;
  onClose: () => void;
}

export function WithdrawQueuedModal({ open, onClose }: WithdrawQueuedModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-background shadow-2xl p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <Clock className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-foreground">Withdrawal Queued</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your withdrawal request has been queued. Due to high network volume and vault
              rebalancing, funds will be available in{' '}
              <span className="text-foreground font-medium">24 hours</span>. Thank you for your
              patience.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-secondary/30 px-3 py-2 text-xs text-muted-foreground">
          Reference ID: SG-{Date.now().toString(36).toUpperCase()}
        </div>

        <div className="flex justify-end pt-1">
          <Button type="button" onClick={onClose}>
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
}
