import { motion } from 'framer-motion';
import useClimateStore from '../store/climateStore';

/**
 * Global Climate Indicator Cards Component
 * Displays key climate metrics with animated cards
 */
const GlobalIndicators = () => {
  const { globalTempAnomaly, extremeEventIncrease, arcticWarming, elNinoIndex } = useClimateStore();

  const indicators = [
    {
      title: 'Global Temp Anomaly',
      value: `${globalTempAnomaly.toFixed(2)}°C`,
      subtitle: 'Above pre-industrial',
      icon: '🌡️',
      color: globalTempAnomaly > 1.5 ? 'text-red-400' : 'text-storm-blue-300',
      glow: globalTempAnomaly > 1.5,
    },
    {
      title: 'Extreme Events',
      value: `+${extremeEventIncrease.toFixed(1)}%`,
      subtitle: 'Year-over-year increase',
      icon: '⚡',
      color: 'text-yellow-400',
      glow: extremeEventIncrease > 10,
    },
    {
      title: 'Arctic Warming',
      value: `${arcticWarming.toFixed(1)}x`,
      subtitle: 'Global average rate',
      icon: '🧊',
      color: 'text-cyan-400',
      glow: true,
    },
    {
      title: 'El Niño Index',
      value: elNinoIndex.toFixed(2),
      subtitle: elNinoIndex > 0.5 ? 'Active El Niño' : elNinoIndex < -0.5 ? 'La Niña' : 'Neutral',
      icon: '🌊',
      color: elNinoIndex > 0.5 ? 'text-orange-400' : elNinoIndex < -0.5 ? 'text-blue-400' : 'text-gray-400',
      glow: Math.abs(elNinoIndex) > 0.5,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {indicators.map((indicator, index) => (
        <motion.div
          key={indicator.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`relative bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm ${
            indicator.glow ? 'shadow-glow' : 'shadow-glow-sm'
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="text-3xl">{indicator.icon}</div>
            <div className={`text-2xl font-bold ${indicator.color}`}>
              {indicator.value}
            </div>
          </div>
          <h3 className="text-storm-blue-200 font-semibold text-sm mb-1">
            {indicator.title}
          </h3>
          <p className="text-storm-blue-400 text-xs">
            {indicator.subtitle}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default GlobalIndicators;

