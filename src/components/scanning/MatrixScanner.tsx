import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MatrixScannerProps {
  walletAddress: string;
  onComplete: () => void;
}

const SCAN_DURATION = 3500;
const HEX_CHARS = '0123456789ABCDEF';

interface FallingChar {
  id: number;
  char: string;
  x: number;
  delay: number;
  duration: number;
}

const ScanningStage = ({ stage }: { stage: number }) => {
  const stages = [
    'Connecting to FairScale Protocol...',
    'Scanning on-chain history...',
    'Analyzing transaction patterns...',
    'Computing reputation score...',
  ];

  return (
    <motion.div
      key={stage}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="text-lg md:text-xl text-muted-foreground"
    >
      {stages[stage]}
    </motion.div>
  );
};

export const MatrixScanner = ({ walletAddress, onComplete }: MatrixScannerProps) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  // Generate falling characters based on wallet address
  const fallingChars = useMemo(() => {
    const chars: FallingChar[] = [];
    const addressChars = walletAddress.toUpperCase().replace(/[^0-9A-F]/g, '');
    
    for (let i = 0; i < 100; i++) {
      chars.push({
        id: i,
        char: addressChars[i % addressChars.length] || HEX_CHARS[Math.floor(Math.random() * 16)],
        x: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 3,
      });
    }
    return chars;
  }, [walletAddress]);

  useEffect(() => {
    const startTime = Date.now();
    
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / SCAN_DURATION) * 100, 100);
      setProgress(newProgress);

      // Update stage based on progress
      if (newProgress < 25) setStage(0);
      else if (newProgress < 50) setStage(1);
      else if (newProgress < 75) setStage(2);
      else setStage(3);

      if (newProgress >= 100) {
        clearInterval(progressInterval);
        setTimeout(onComplete, 500);
      }
    }, 50);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Matrix Rain Background */}
      <div className="absolute inset-0 overflow-hidden">
        {fallingChars.map((char) => (
          <motion.span
            key={char.id}
            className="absolute text-primary/60 font-mono text-sm"
            style={{ left: `${char.x}%` }}
            initial={{ y: '-10%', opacity: 0 }}
            animate={{ 
              y: '110%', 
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: char.duration,
              delay: char.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {char.char}
          </motion.span>
        ))}
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Pulsing Orb */}
        <motion.div
          className="relative mb-8"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Outer glow */}
          <div className="absolute inset-0 rounded-full bg-primary/30 blur-3xl scale-150" />
          
          {/* Main orb */}
          <motion.div
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center glow-green"
            animate={{ 
              boxShadow: [
                '0 0 30px hsl(142, 76%, 45%, 0.4)',
                '0 0 60px hsl(142, 76%, 45%, 0.6)',
                '0 0 30px hsl(142, 76%, 45%, 0.4)',
              ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <span className="text-3xl md:text-4xl font-bold text-primary-foreground">
              {Math.round(progress)}%
            </span>
          </motion.div>

          {/* Orbiting ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/50"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            style={{ scale: 1.3 }}
          />
        </motion.div>

        {/* Wallet Address */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-6 px-4 py-2 rounded-lg glass"
        >
          <span className="font-mono text-sm text-muted-foreground">
            {walletAddress.slice(0, 8)}...{walletAddress.slice(-8)}
          </span>
        </motion.div>

        {/* Stage Text */}
        <div className="h-8">
          <AnimatePresence mode="wait">
            <ScanningStage key={stage} stage={stage} />
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 w-64 h-1 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
};
