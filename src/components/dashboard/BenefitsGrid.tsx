import { Percent, ArrowRightLeft, Gift } from 'lucide-react';
import { BenefitCard } from './BenefitCard';

const benefits = [
  {
    icon: Percent,
    title: 'Lending APY',
    highValue: '12%',
    lowValue: '5%',
    unit: 'Annual Yield',
    description: 'Earn higher yields on your deposited assets. High-trust users receive priority access to lending pools with boosted returns.',
    whyText: 'Your FairScale score proves you are a long-term active user with consistent on-chain behavior, reducing risk for lenders.',
    unlockRequirements: [
      'Maintain wallet activity for 6+ months',
      'Complete at least 50 on-chain transactions',
      'Hold diverse token portfolio',
    ],
  },
  {
    icon: ArrowRightLeft,
    title: 'Swap Fee',
    highValue: '0.1%',
    lowValue: '0.3%',
    unit: 'Per Transaction',
    description: 'Trade tokens with reduced fees. Verified users get the lowest fees on all swaps across supported DEXs.',
    whyText: 'High reputation users have demonstrated reliable trading patterns and are less likely to engage in harmful MEV activities.',
    unlockRequirements: [
      'Avoid suspicious transaction patterns',
      'Build positive trading history',
      'Stake governance tokens',
    ],
  },
  {
    icon: Gift,
    title: 'Airdrop Multiplier',
    highValue: '2.5x',
    lowValue: '1x',
    unit: 'Bonus',
    description: 'Get boosted allocations in upcoming token airdrops. Trusted users receive priority access and multiplied rewards.',
    whyText: 'Projects reward genuine community members. Your score confirms you are not a sybil attacker or airdrop farmer.',
    unlockRequirements: [
      'Verify unique wallet ownership',
      'Participate in governance votes',
      'Engage with multiple protocols',
    ],
  },
];

export const BenefitsGrid = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {benefits.map((benefit, index) => (
        <BenefitCard key={benefit.title} config={benefit} index={index} />
      ))}
    </div>
  );
};
