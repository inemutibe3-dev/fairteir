import { motion } from 'framer-motion';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Shield, Zap, TrendingUp } from 'lucide-react';

const FloatingOrb = ({ delay, size, x, y }: { delay: number; size: number; x: string; y: string }) => (
  <motion.div
    className="absolute rounded-full bg-primary/20 blur-3xl"
    style={{ width: size, height: size, left: x, top: y }}
    animate={{
      y: [0, -30, 0],
      opacity: [0.3, 0.6, 0.3],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 6,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any; title: string; description: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    className="glass rounded-xl p-6 hover:border-primary/50 transition-colors"
  >
    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm">{description}</p>
  </motion.div>
);

export const HeroSection = () => {
  const { connected } = useWallet();

  if (connected) return null;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-primary/5" />
      <FloatingOrb delay={0} size={400} x="10%" y="20%" />
      <FloatingOrb delay={2} size={300} x="70%" y="60%" />
      <FloatingOrb delay={4} size={250} x="80%" y="10%" />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">Powered by FairScale Protocol</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="text-foreground">Trust is your</span>
          <br />
          <span className="text-primary text-glow-green">new currency.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          Connect your Solana wallet to unlock your FairTier.
          <br />
          <span className="text-primary">Higher scores = Lower fees & Higher APY.</span>
        </motion.p>

        {/* Connect Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative inline-block"
        >
          {/* Glow effect behind button */}
          <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full scale-150 pulse-glow" />
          
          <div className="relative">
            <WalletMultiButton 
              style={{
                background: 'linear-gradient(135deg, hsl(142, 76%, 45%), hsl(142, 76%, 35%))',
                borderRadius: '12px',
                padding: '16px 48px',
                fontSize: '18px',
                fontWeight: '600',
                border: 'none',
                boxShadow: '0 0 30px hsl(142, 76%, 45%, 0.4)',
                transition: 'all 0.3s ease',
              }}
            />
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <FeatureCard
            icon={Shield}
            title="Reputation-Based Access"
            description="Your on-chain history unlocks exclusive DeFi benefits and premium rates."
            delay={0.8}
          />
          <FeatureCard
            icon={Zap}
            title="Lower Fees"
            description="High trust scores mean reduced transaction fees across the platform."
            delay={1}
          />
          <FeatureCard
            icon={TrendingUp}
            title="Boosted APY"
            description="Trusted users earn up to 2.4x higher yields on lending protocols."
            delay={1.2}
          />
        </div>
      </div>
    </div>
  );
};
