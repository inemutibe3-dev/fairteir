import { motion } from 'framer-motion';
import { useFairScale, getTierColor, getTierLabel } from '@/contexts/FairScaleContext';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export const TrustMeter = () => {
  const { score, tier } = useFairScale();

  if (score === null || tier === null) return null;

  const tierColor = getTierColor(tier);
  const tierLabel = getTierLabel(tier);

  // Data for the gauge
  const gaugeData = [
    { value: score, name: 'score' },
    { value: 100 - score, name: 'remaining' },
  ];

  const getColorHex = (tierColor: string) => {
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

  const colorHex = getColorHex(tierColor);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="glass rounded-2xl p-6 md:p-8"
    >
      <h2 className="text-xl font-semibold text-foreground mb-6 text-center">Trust Score</h2>
      
      <div className="relative w-full max-w-[300px] mx-auto">
        {/* Semi-circular gauge */}
        <div className="relative h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={gaugeData}
                cx="50%"
                cy="100%"
                startAngle={180}
                endAngle={0}
                innerRadius="70%"
                outerRadius="100%"
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                <Cell fill={colorHex} />
                <Cell fill="hsl(217, 33%, 17%)" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-4">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-5xl md:text-6xl font-bold text-${tierColor} text-glow-${tier === 'high' ? 'green' : tier === 'medium' ? 'gold' : 'red'}`}
              style={{ color: colorHex }}
            >
              {score}
            </motion.span>
            <span className="text-muted-foreground text-sm mt-1">out of 100</span>
          </div>
        </div>

        {/* Tier markers */}
        <div className="flex justify-between px-2 mt-4 text-xs text-muted-foreground">
          <span className="text-neon-red">0</span>
          <span className="text-neon-red">40</span>
          <span className="text-neon-gold">79</span>
          <span className="text-neon-green">100</span>
        </div>

        {/* Tier Label Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`mt-6 mx-auto w-fit px-4 py-2 rounded-full border glow-${tier === 'high' ? 'green' : tier === 'medium' ? 'gold' : 'red'}`}
          style={{ 
            borderColor: colorHex,
            backgroundColor: `${colorHex}20`,
          }}
        >
          <span 
            className="font-semibold"
            style={{ color: colorHex }}
          >
            {tierLabel}
          </span>
        </motion.div>
      </div>

      {/* Tier Legend */}
      <div className="mt-8 grid grid-cols-3 gap-4 text-center text-sm">
        <div className="flex flex-col items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-neon-red" />
          <span className="text-muted-foreground">0-40</span>
          <span className="text-xs text-neon-red">High Risk</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-neon-gold" />
          <span className="text-muted-foreground">41-79</span>
          <span className="text-xs text-neon-gold">Emerging</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-neon-green" />
          <span className="text-muted-foreground">80-100</span>
          <span className="text-xs text-neon-green">Verified</span>
        </div>
      </div>
    </motion.div>
  );
};
