import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { UserProfile } from '../App';
import PortfolioChart from './charts/PortfolioChart';
import CategoryChart from './charts/CategoryChart';
import GrowthChart from './charts/GrowthChart';

interface DashboardProps {
  userProfile: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ userProfile }) => {
  // Mock portfolio data
  const portfolioData = {
    totalInvested: 850000,
    currentValue: 1120000,
    netGain: 270000,
    netGainPercentage: 31.76
  };

  const quickStats = [
    {
      title: 'Best Performing Asset',
      value: 'HDFC Equity Fund',
      change: '+42.3%',
      icon: TrendingUp,
      positive: true
    },
    {
      title: 'Worst Performing Asset',
      value: 'Tech Stocks Portfolio',
      change: '-8.2%',
      icon: TrendingDown,
      positive: false
    },
    {
      title: 'Upcoming SIPs',
      value: '₹25,000',
      change: '3 payments due',
      icon: Calendar,
      positive: true
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-4xl font-bold text-black mb-2">Your Wealth Snapshot</h1>
        <p className="text-gray-600">Welcome back, {userProfile.name}</p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
        <div className="bg-blue-600 text-white p-4 sm:p-8">
          <h3 className="text-sm sm:text-lg font-medium mb-2">Total Invested</h3>
          <p className="text-xl sm:text-3xl font-bold">₹{(portfolioData.totalInvested / 100000).toFixed(1)}L</p>
        </div>

        <div className="bg-gray-100 p-4 sm:p-8 border-2 border-gray-200">
          <h3 className="text-sm sm:text-lg font-medium mb-2">Current Value</h3>
          <p className="text-xl sm:text-3xl font-bold">₹{(portfolioData.currentValue / 100000).toFixed(1)}L</p>
        </div>

        <div className={`p-4 sm:p-8 border-2 sm:col-span-2 lg:col-span-1 ${portfolioData.netGain >= 0 ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
          <h3 className="text-sm sm:text-lg font-medium mb-2">Net Gain/Loss</h3>
          <p className={`text-xl sm:text-3xl font-bold ${portfolioData.netGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            +₹{(portfolioData.netGain / 100000).toFixed(1)}L
          </p>
          <p className={`text-sm sm:text-lg ${portfolioData.netGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ({portfolioData.netGainPercentage > 0 ? '+' : ''}{portfolioData.netGainPercentage}%)
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 mb-8 sm:mb-12">
        <div className="bg-white border-2 border-gray-200 p-6">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Portfolio Distribution</h3>
          <PortfolioChart />
        </div>

        <div className="bg-white border-2 border-gray-200 p-6">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Category Performance</h3>
          <CategoryChart />
        </div>
      </div>

      <div className="mb-8 sm:mb-12">
        <div className="bg-white border-2 border-gray-200 p-6">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Portfolio Growth Trend</h3>
          <GrowthChart />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white border-2 border-gray-200 p-4 sm:p-6 hover:border-black transition-colors">
              <div className="flex items-center justify-between mb-4">
                <Icon size={24} className={stat.positive ? 'text-green-600' : 'text-red-600'} />
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">{stat.title}</h3>
              <p className="text-lg sm:text-xl font-bold text-black mb-1">{stat.value}</p>
              <p className={`text-sm ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;