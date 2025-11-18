import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import useClimateStore, { getClimateState } from '../store/climateStore';
import {
  simulateElNino,
  simulateTemperatureAnomaly,
  simulateExtremeEvents,
  simulateRegionalData,
} from '../utils/climateSimulator';

// Import all components
import GlobalIndicators from '../components/GlobalIndicators';
import TemperatureAnomalyChart from '../components/TemperatureAnomalyChart';
import ExtremeWeatherChart from '../components/ExtremeWeatherChart';
import ElNinoVisualization from '../components/ElNinoVisualization';
import RegionalImpact from '../components/RegionalImpact';
import PolarInsights from '../components/PolarInsights';
import ClimateAlerts from '../components/ClimateAlerts';
import DataStream from '../components/DataStream';

/**
 * Main Dashboard Container Component
 * Orchestrates all dashboard components and real-time data updates
 */
const Dashboard = () => {
  const updateClimateData = useClimateStore((state) => state.updateClimateData);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Simulate real-time climate data updates every 5 seconds
    intervalRef.current = setInterval(() => {
      const state = getClimateState();
      const newTempAnomaly = simulateTemperatureAnomaly(state.globalTempAnomaly);
      const newElNinoIndex = simulateElNino(state.elNinoIndex);
      const newExtremeEvents = simulateExtremeEvents(state.extremeEvents);
      const newRegionalData = simulateRegionalData(state.regionalData);

      // Calculate extreme event increase
      const previousTotal = Object.values(state.extremeEvents).reduce((a, b) => a + b, 0);
      const currentTotal = Object.values(newExtremeEvents).reduce((a, b) => a + b, 0);
      const extremeEventIncrease = previousTotal > 0
        ? ((currentTotal - previousTotal) / previousTotal) * 100
        : 8;

      // Calculate Arctic warming (3x global average)
      const arcticWarming = newTempAnomaly * 3;

      updateClimateData({
        globalTempAnomaly: newTempAnomaly,
        elNinoIndex: newElNinoIndex,
        extremeEvents: newExtremeEvents,
        regionalData: newRegionalData,
        extremeEventIncrease,
        arcticWarming,
      });
    }, 5000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  return (
    <div className="min-h-screen bg-dark-bg p-4 md:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-storm-blue-200 mb-2 flex items-center gap-3">
            <span>🌍</span> Climate Patterns Analytics Dashboard
          </h1>
          <p className="text-storm-blue-400 text-sm md:text-base">
            Real-time global climate monitoring and analysis
          </p>
        </motion.div>

        {/* Global Indicators */}
        <div className="mb-6">
          <GlobalIndicators />
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Temperature Anomaly Chart */}
          <TemperatureAnomalyChart />

          {/* Extreme Weather Chart */}
          <ExtremeWeatherChart />
        </div>

        {/* El Niño Visualization - Full Width */}
        <div className="mb-6">
          <ElNinoVisualization />
        </div>

        {/* Regional and Polar Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <RegionalImpact />
          <PolarInsights />
        </div>

        {/* Alerts and Data Stream */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ClimateAlerts />
          <DataStream />
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;

