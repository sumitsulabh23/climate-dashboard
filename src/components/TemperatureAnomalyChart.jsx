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
 * Temperature Anomaly Line Chart Component
 * Displays historical temperature anomaly data with Chart.js
 */
const TemperatureAnomalyChart = () => {
  const { temperatureHistory, addTemperatureDataPoint, globalTempAnomaly } = useClimateStore();
  const intervalRef = useRef(null);

  useEffect(() => {
    // Initialize with historical data if empty
    if (temperatureHistory.length === 0) {
      const historical = generateHistoricalData(12);
      historical.forEach((point) => {
        addTemperatureDataPoint({
          month: point.month,
          value: point.tempAnomaly,
        });
      });
    }

    // Update chart every 5 seconds
    intervalRef.current = setInterval(() => {
      const month = new Date().toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      addTemperatureDataPoint({
        month,
        value: globalTempAnomaly,
      });
    }, 5000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [temperatureHistory.length, addTemperatureDataPoint, globalTempAnomaly]);

  const chartData = {
    labels: temperatureHistory.map((d) => d.month),
    datasets: [
      {
        label: 'Temperature Anomaly (°C)',
        data: temperatureHistory.map((d) => d.value),
        borderColor: 'rgb(0, 119, 230)',
        backgroundColor: 'rgba(0, 119, 230, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: 'rgb(0, 119, 230)',
        pointBorderColor: '#0a0f1c',
        pointBorderWidth: 2,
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
        ticks: {
          color: '#80c2ff',
          font: {
            size: 10,
          },
          callback: function (value) {
            return value.toFixed(1) + '°C';
          },
        },
        grid: {
          color: 'rgba(0, 119, 230, 0.1)',
        },
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm shadow-glow-sm"
    >
      <h2 className="text-xl font-bold text-storm-blue-200 mb-4 flex items-center gap-2">
        <span>📈</span> Global Temperature Anomaly Trend
      </h2>
      <div className="h-64">
        <Line data={chartData} options={chartOptions} />
      </div>
    </motion.div>
  );
};

export default TemperatureAnomalyChart;

