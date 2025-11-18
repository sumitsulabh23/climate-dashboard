import { motion, AnimatePresence } from 'framer-motion';
import useClimateStore from '../store/climateStore';

/**
 * Climate Alerts System Component
 * Displays real-time climate alerts based on thresholds
 */
const ClimateAlerts = () => {
  const { alerts, clearAlerts } = useClimateStore();

  const getAlertIcon = (type) => {
    switch (type) {
      case 'high':
        return '🔴';
      case 'warning':
        return '⚠️';
      default:
        return 'ℹ️';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'high':
        return 'bg-red-500/20 border-red-500/50 text-red-300';
      case 'warning':
        return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-300';
      default:
        return 'bg-blue-500/20 border-blue-500/50 text-blue-300';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm shadow-glow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-storm-blue-200 flex items-center gap-2">
          <span>🚨</span> Climate Alerts
        </h2>
        {alerts.length > 0 && (
          <button
            onClick={clearAlerts}
            className="text-xs text-storm-blue-400 hover:text-storm-blue-300 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>
      <div className="space-y-3 max-h-64 overflow-y-auto">
        <AnimatePresence>
          {alerts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-8 text-storm-blue-400"
            >
              <div className="text-4xl mb-2">✅</div>
              <p>No active alerts</p>
            </motion.div>
          ) : (
            alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`border rounded-lg p-4 ${getAlertColor(alert.type)}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getAlertIcon(alert.type)}</span>
                  <div className="flex-1">
                    <p className="font-semibold mb-1">{alert.message}</p>
                    <p className="text-xs opacity-75">
                      {new Date(alert.timestamp).toLocaleString()}
                    </p>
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

export default ClimateAlerts;

