import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const CategoryChart: React.FC = () => {
  const data = {
    labels: ['Stocks', 'Mutual Funds', 'Insurance', 'Gold/Bonds', 'Others'],
    datasets: [
      {
        label: 'Invested Amount',
        data: [350, 250, 120, 80, 50],
        backgroundColor: '#D0D0D0',
        borderColor: '#A0A0A0',
        borderWidth: 1,
      },
      {
        label: 'Current Value',
        data: [485, 315, 145, 95, 80],
        backgroundColor: '#2563eb',
        borderColor: '#2563eb',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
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
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: '#f0f0f0'
        },
        ticks: {
          callback: function(value: any) {
            return '₹' + value + 'K';
          }
        }
      },
    },
  };

  return (
    <div className="h-64 sm:h-80">
      <Bar data={data} options={options} />
    </div>
  );
};

export default CategoryChart;