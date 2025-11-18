import { motion } from 'framer-motion';
import useClimateStore from '../store/climateStore';

/**
 * Polar Region Insights Component
 * Compares Arctic vs Antarctic climate data
 */
const PolarInsights = () => {
  const { regionalData } = useClimateStore();
  const { arctic, antarctic } = regionalData;

  const polarData = [
    {
      name: 'Arctic',
      data: arctic,
      icon: '🧊',
      color: 'from-cyan-500/20 to-blue-500/20',
      borderColor: 'border-cyan-500/30',
      warmingRate: '3.6x',
    },
    {
      name: 'Antarctic',
      data: antarctic,
      icon: '❄️',
      color: 'from-blue-500/20 to-indigo-500/20',
      borderColor: 'border-blue-500/30',
      warmingRate: '1.8x',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm shadow-glow-sm"
    >
      <h2 className="text-xl font-bold text-storm-blue-200 mb-6 flex items-center gap-2">
        <span>🌐</span> Polar Region Insights
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {polarData.map((polar, index) => (
          <motion.div
            key={polar.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className={`bg-gradient-to-br ${polar.color} border ${polar.borderColor} rounded-lg p-5`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{polar.icon}</span>
                <h3 className="text-lg font-semibold text-storm-blue-200">
                  {polar.name}
                </h3>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-storm-blue-400 text-sm">Temperature Anomaly</span>
                <span className="text-storm-blue-200 font-bold">
                  {polar.data.temp.toFixed(2)}°C
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-storm-blue-400 text-sm">Ice Loss Rate</span>
                <span className="text-storm-blue-200 font-bold">
                  {polar.data.iceLoss.toFixed(1)}% / decade
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-storm-blue-400 text-sm">Warming Rate</span>
                <span className="text-storm-blue-200 font-bold">
                  {polar.warmingRate} global avg
                </span>
              </div>
            </div>
            {polar.name === 'Arctic' && (
              <div className="mt-4 pt-4 border-t border-storm-blue-500/20">
                <p className="text-xs text-yellow-400">
                  ⚠️ Arctic warming at 3x global average rate
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PolarInsights;

