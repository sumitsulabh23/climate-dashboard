import { motion } from 'framer-motion';
import useClimateStore from '../store/climateStore';

/**
 * Regional Impact Analysis Container Component
 * Displays climate impact data for different regions
 */
const RegionalImpact = () => {
  const { regionalData } = useClimateStore();

  const regions = [
    {
      name: 'Tropical',
      data: regionalData.tropical,
      icon: '🌴',
      color: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
    },
    {
      name: 'Temperate',
      data: regionalData.temperate,
      icon: '🌍',
      color: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm shadow-glow-sm"
    >
      <h2 className="text-xl font-bold text-storm-blue-200 mb-6 flex items-center gap-2">
        <span>🗺️</span> Regional Climate Impact
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {regions.map((region, index) => (
          <motion.div
            key={region.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className={`bg-gradient-to-br ${region.color} border ${region.borderColor} rounded-lg p-5`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{region.icon}</span>
                <h3 className="text-lg font-semibold text-storm-blue-200">
                  {region.name} Region
                </h3>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-storm-blue-400 text-sm">Temperature Anomaly</span>
                <span className="text-storm-blue-200 font-bold">
                  {region.data.temp.toFixed(2)}°C
                </span>
              </div>
              {region.data.events && (
                <div className="flex justify-between items-center">
                  <span className="text-storm-blue-400 text-sm">Extreme Events</span>
                  <span className="text-storm-blue-200 font-bold">
                    {region.data.events}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RegionalImpact;

