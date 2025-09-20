import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PortfolioChart: React.FC = () => {
  const data = {
    labels: ['Stocks', 'Mutual Funds', 'Insurance', 'Gold/Bonds', 'Others'],
    datasets: [
      {
        data: [43.3, 28.1, 12.9, 8.5, 7.2],
        backgroundColor: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe'],
        borderColor: ['#ffffff'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          font: {
            size: 12,
            weight: '500'
          }
        }
      },
      tooltip: {
        backgroundColor: '#000000',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#ffffff',
        borderWidth: 1
      }
    },
  };

  return (
    <div className="h-64 sm:h-80">
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default PortfolioChart;