import { useState } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '@solana/wallet-adapter-react';
import { Copy, Check, LogOut, ExternalLink } from 'lucide-react';
import { useFairScale, getTierColor, getTierLabel } from '@/contexts/FairScaleContext';
import { Button } from '@/components/ui/button';

export const TopBar = () => {
  const { publicKey, disconnect } = useWallet();
  const { score, tier, resetScore } = useFairScale();
  const [copied, setCopied] = useState(false);

  if (!publicKey || score === null || tier === null) return null;

  const address = publicKey.toString();
  const truncatedAddress = `${address.slice(0, 4)}...${address.slice(-4)}`;
  const tierColor = getTierColor(tier);
  const tierLabel = getTierLabel(tier);

  const copyAddress = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDisconnect = () => {
    resetScore();
    disconnect();
  };

  const getColorHex = () => {
    switch (tierColor) {
      case 'neon-green':
        return '#22c55e';
      case 'neon-gold':
        return '#eab308';
      case 'neon-red':
        return '#ef4444';
      default:
        return '#22c55e';
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong sticky top-0 z-40 border-b border-border"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <span className="text-xl font-bold text-primary">FS</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-foreground">FairScale</h1>
            <p className="text-xs text-muted-foreground">Reputation Dashboard</p>
          </div>
        </div>

        {/* Center - Score Badge */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className={`flex items-center gap-3 px-4 py-2 rounded-full glass glow-${tier === 'high' ? 'green' : tier === 'medium' ? 'gold' : 'red'}`}
          style={{ borderColor: getColorHex() }}
        >
          <span 
            className="text-2xl font-bold"
            style={{ color: getColorHex() }}
          >
            {score}
          </span>
          <div className="h-6 w-px bg-border" />
          <span 
            className="text-sm font-medium"
            style={{ color: getColorHex() }}
          >
            {tierLabel}
          </span>
        </motion.div>

        {/* Right - Wallet Info */}
        <div className="flex items-center gap-3">
          {/* Wallet Address */}
          <button
            onClick={copyAddress}
            className="flex items-center gap-2 px-3 py-2 rounded-lg glass hover:bg-secondary/50 transition-colors"
          >
            <span className="font-mono text-sm text-foreground">{truncatedAddress}</span>
            {copied ? (
              <Check className="w-4 h-4 text-primary" />
            ) : (
              <Copy className="w-4 h-4 text-muted-foreground" />
            )}
          </button>

          {/* Solscan Link */}
          <a
            href={`https://solscan.io/account/${address}?cluster=devnet`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg glass hover:bg-secondary/50 transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </a>

          {/* Disconnect */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDisconnect}
            className="hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.header>
  );
};
