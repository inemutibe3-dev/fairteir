import { useEffect, useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { AnimatePresence } from 'framer-motion';
import { HeroSection } from '@/components/landing/HeroSection';
import { MatrixScanner } from '@/components/scanning/MatrixScanner';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { useFairScale } from '@/contexts/FairScaleContext';

type AppState = 'landing' | 'scanning' | 'dashboard';

const Index = () => {
  const { connected, publicKey } = useWallet();
  const { score, isLoading, fetchScore } = useFairScale();
  const [appState, setAppState] = useState<AppState>('landing');
  const [hasScanned, setHasScanned] = useState(false);

  // Handle wallet connection - immediately trigger real API call
  useEffect(() => {
    if (connected && publicKey && !hasScanned) {
      setAppState('scanning');
      fetchScore(publicKey.toString());
      setHasScanned(true);
    } else if (!connected) {
      setAppState('landing');
      setHasScanned(false);
    }
  }, [connected, publicKey, hasScanned, fetchScore]);

  // Transition to dashboard when score is loaded (real API response received)
  useEffect(() => {
    if (score !== null && !isLoading && appState === 'scanning') {
      setAppState('dashboard');
    }
  }, [score, isLoading, appState]);

  const handleScanComplete = () => {
    setAppState('dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {appState === 'landing' && <HeroSection key="hero" />}
        
        {appState === 'scanning' && publicKey && (
          <MatrixScanner 
            key="scanner"
            walletAddress={publicKey.toString()} 
            onComplete={handleScanComplete} 
          />
        )}
        
        {appState === 'dashboard' && <Dashboard key="dashboard" />}
      </AnimatePresence>
    </div>
  );
};

export default Index;
