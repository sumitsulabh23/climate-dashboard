import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import useClimateStore from '../store/climateStore';
import { generateHistoricalData } from '../utils/climateSimulator';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

/**
 * El Niño / Climate Cycle Visualization Component
 * Shows El Niño-Southern Oscillation (ENSO) index over time
 */
const ElNinoVisualization = () => {
  const { elNinoHistory, elNinoIndex, addElNinoDataPoint } = useClimateStore();
  const intervalRef = useRef(null);

  useEffect(() => {
    // Initialize with historical data if empty
    if (elNinoHistory.length === 0) {
      const historical = generateHistoricalData(24);
      historical.forEach((point) => {
        addElNinoDataPoint({
          month: point.month,
          value: point.elNinoIndex,
        });
      });
    }

    // Update every 5 seconds
    intervalRef.current = setInterval(() => {
      const month = new Date().toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      addElNinoDataPoint({
        month,
        value: elNinoIndex,
      });
    }, 5000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [elNinoHistory.length, addElNinoDataPoint, elNinoIndex]);

  // Generate colors based on values
  const getColorForValue = (value) => {
    if (value > 0.5) return { border: 'rgb(255, 152, 0)', fill: 'rgba(255, 152, 0, 0.1)' };
    if (value < -0.5) return { border: 'rgb(33, 150, 243)', fill: 'rgba(33, 150, 243, 0.1)' };
    return { border: 'rgb(158, 158, 158)', fill: 'rgba(158, 158, 158, 0.1)' };
  };

  const chartData = {
    labels: elNinoHistory.map((d) => d.month),
    datasets: [
      {
        label: 'El Niño Index',
        data: elNinoHistory.map((d) => d.value),
        borderColor: 'rgb(0, 119, 230)',
        backgroundColor: 'rgba(0, 119, 230, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: elNinoHistory.map((d) => getColorForValue(d.value).border),
        pointBorderColor: '#0a0f1c',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: '#b3d9ff',
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(10, 15, 28, 0.9)',
        titleColor: '#b3d9ff',
        bodyColor: '#e6f0ff',
        borderColor: 'rgba(0, 119, 230, 0.5)',
        borderWidth: 1,
        padding: 12,
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#80c2ff',
          font: {
            size: 10,
          },
        },
        grid: {
          color: 'rgba(0, 119, 230, 0.1)',
        },
      },
      y: {
        min: -2,
        max: 2,
        ticks: {
          color: '#80c2ff',
          font: {
            size: 10,
          },
        },
        grid: {
          color: 'rgba(0, 119, 230, 0.1)',
        },
      },
    },
  };

  const getStatus = () => {
    if (elNinoIndex > 0.5) return { text: 'Active El Niño', color: 'text-orange-400' };
    if (elNinoIndex < -0.5) return { text: 'La Niña', color: 'text-blue-400' };
    return { text: 'Neutral', color: 'text-gray-400' };
  };

  const status = getStatus();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm shadow-glow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-storm-blue-200 flex items-center gap-2">
          <span>🌊</span> El Niño-Southern Oscillation (ENSO)
        </h2>
        <div className={`text-lg font-semibold ${status.color}`}>
          {status.text}
        </div>
      </div>
      <div className="h-64">
        <Line data={chartData} options={chartOptions} />
      </div>
      <div className="mt-4 flex gap-4 text-xs text-storm-blue-400">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-400 rounded"></div>
          <span>El Niño (Index &gt; 0.5)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-400 rounded"></div>
          <span>Neutral (-0.5 to 0.5)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-400 rounded"></div>
          <span>La Niña (Index &lt; -0.5)</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ElNinoVisualization;

