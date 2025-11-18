import { motion, AnimatePresence } from 'framer-motion';
import useClimateStore from '../store/climateStore';

/**
 * Real-time Climate Data Stream Component
 * Displays live updating climate data feed
 */
const DataStream = () => {
  const { dataStream } = useClimateStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm shadow-glow-sm"
    >
      <h2 className="text-xl font-bold text-storm-blue-200 mb-4 flex items-center gap-2">
        <span>📡</span> Real-time Data Stream
      </h2>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        <AnimatePresence>
          {dataStream.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-storm-blue-400"
            >
              <div className="text-4xl mb-2">📊</div>
              <p>Waiting for data...</p>
            </motion.div>
          ) : (
            dataStream.map((entry, index) => (
              <motion.div
                key={`${entry.timestamp}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="bg-storm-blue-800/20 border border-storm-blue-500/20 rounded p-3 text-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-storm-blue-400 text-xs">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </span>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-storm-blue-300">🌡️</span>
                      <span className="text-storm-blue-200 font-mono">
                        {entry.tempAnomaly.toFixed(2)}°C
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-storm-blue-300">🌊</span>
                      <span className="text-storm-blue-200 font-mono">
                        {entry.elNinoIndex.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default DataStream;

