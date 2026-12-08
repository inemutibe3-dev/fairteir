import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Lock, Unlock, Check } from 'lucide-react';
import { useFairScale, TrustTier } from '@/contexts/FairScaleContext';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface BenefitConfig {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  highValue: string;
  lowValue: string;
  unit: string;
  description: string;
  whyText: string;
  unlockRequirements: string[];
}

interface BenefitCardProps {
  config: BenefitConfig;
  index: number;
}

const getColorStyles = (tier: TrustTier | null, isHighTier: boolean) => {
  if (isHighTier) {
    return {
      borderColor: '#eab308',
      glowClass: 'glow-gold',
      textColor: '#eab308',
      bgColor: 'rgba(234, 179, 8, 0.1)',
    };
  }
  return {
    borderColor: 'hsl(217, 33%, 25%)',
    glowClass: '',
    textColor: 'hsl(215, 20%, 65%)',
    bgColor: 'transparent',
  };
};

export const BenefitCard = ({ config, index }: BenefitCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { score, tier } = useFairScale();
  
  const isHighTier = tier === 'high';
  const styles = getColorStyles(tier, isHighTier);
  const displayValue = isHighTier ? config.highValue : config.lowValue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`glass rounded-xl overflow-hidden transition-all duration-300 ${styles.glowClass}`}
      style={{ 
        borderColor: styles.borderColor,
        borderWidth: '1px',
      }}
    >
      {/* Card Header */}
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between mb-4">
          <div 
            className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: styles.bgColor }}
          >
          <config.icon 
            className={`w-6 h-6 ${isHighTier ? 'text-neon-gold' : 'text-muted-foreground'}`}
          />
          </div>

          <div className="flex items-center gap-2">
            {/* Why tooltip */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1 rounded hover:bg-secondary/50 transition-colors">
                  <HelpCircle className="w-4 h-4 text-muted-foreground" />
                </button>
              </TooltipTrigger>
              <TooltipContent className="max-w-[250px] glass">
                <p className="text-sm">{config.whyText}</p>
              </TooltipContent>
            </Tooltip>

            {/* Lock/Unlock icon */}
            {isHighTier ? (
              <Unlock className="w-4 h-4" style={{ color: styles.textColor }} />
            ) : (
              <Lock className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2">{config.title}</h3>
        
        {/* Value Display */}
        <div className="flex items-baseline gap-2">
          <span 
            className="text-3xl font-bold"
            style={{ color: isHighTier ? styles.textColor : 'hsl(var(--foreground))' }}
          >
            {displayValue}
          </span>
          <span className="text-muted-foreground">{config.unit}</span>
          {isHighTier && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-neon-gold/20 text-neon-gold ml-2">
              Boosted
            </span>
          )}
        </div>

        {/* Locked state message */}
        {!isHighTier && (
          <p className="text-sm text-muted-foreground mt-2">
            Reach score 80 to unlock {config.highValue}
          </p>
        )}

        {/* Expand indicator */}
        <div className="flex items-center justify-center mt-4">
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">
                {config.description}
              </p>

              {!isHighTier && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-foreground">How to unlock:</h4>
                  <ul className="space-y-2">
                    {config.unlockRequirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {isHighTier && (
                <div className="flex items-center gap-2 text-neon-gold text-sm">
                  <Check className="w-4 h-4" />
                  <span>Premium tier unlocked!</span>
                </div>
              )}

              {/* Progress to next tier */}
              {!isHighTier && score !== null && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Progress to Verified Trust</span>
                    <span>{score}/80</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${(score / 80) * 100}%` }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
