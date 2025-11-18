import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import useClimateStore from '../store/climateStore';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

/**
 * Extreme Weather Event Frequency Bar Graph Component
 * Displays frequency of different extreme weather events
 */
const ExtremeWeatherChart = () => {
  const { extremeEvents } = useClimateStore();

  const chartData = {
    labels: Object.keys(extremeEvents).map(
      (key) => key.charAt(0).toUpperCase() + key.slice(1)
    ),
    datasets: [
      {
        label: 'Event Count',
        data: Object.values(extremeEvents),
        backgroundColor: [
          'rgba(0, 119, 230, 0.7)',
          'rgba(255, 193, 7, 0.7)',
          'rgba(33, 150, 243, 0.7)',
          'rgba(255, 152, 0, 0.7)',
          'rgba(244, 67, 54, 0.7)',
        ],
        borderColor: [
          'rgb(0, 119, 230)',
          'rgb(255, 193, 7)',
          'rgb(33, 150, 243)',
          'rgb(255, 152, 0)',
          'rgb(244, 67, 54)',
        ],
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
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
            size: 11,
          },
        },
        grid: {
          color: 'rgba(0, 119, 230, 0.1)',
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: '#80c2ff',
          font: {
            size: 10,
          },
          stepSize: 5,
        },
        grid: {
          color: 'rgba(0, 119, 230, 0.1)',
        },
      },
    },
  };

  const totalEvents = Object.values(extremeEvents).reduce((a, b) => a + b, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-storm-blue-900/20 border border-storm-blue-500/30 rounded-lg p-6 backdrop-blur-sm shadow-glow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-storm-blue-200 flex items-center gap-2">
          <span>🌪️</span> Extreme Weather Events
        </h2>
        <div className="text-2xl font-bold text-storm-blue-300">
          {totalEvents}
        </div>
      </div>
      <div className="h-64">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </motion.div>
  );
};

export default ExtremeWeatherChart;

