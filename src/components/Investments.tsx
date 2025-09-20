import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Plus, AlertTriangle, FileText } from 'lucide-react';
import ClaimForm from './ClaimForm';

const Investments: React.FC = () => {
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Mock investment data
  const portfolioSummary = {
    totalInvested: 850000,
    currentValue: 1120000,
    totalGain: 270000,
    gainPercentage: 31.76
  };

  const categories = [
    {
      name: 'Stocks',
      invested: 350000,
      currentValue: 485000,
      gain: 135000,
      gainPercentage: 38.57,
      count: 12
    },
    {
      name: 'Mutual Funds',
      invested: 250000,
      currentValue: 315000,
      gain: 65000,
      gainPercentage: 26.00,
      count: 8
    },
    {
      name: 'Insurance',
      invested: 120000,
      currentValue: 145000,
      gain: 25000,
      gainPercentage: 20.83,
      count: 3
    },
    {
      name: 'Gold/Bonds',
      invested: 80000,
      currentValue: 95000,
      gain: 15000,
      gainPercentage: 18.75,
      count: 5
    },
    {
      name: 'Others',
      invested: 50000,
      currentValue: 80000,
      gain: 30000,
      gainPercentage: 60.00,
      count: 2
    }
  ];

  if (showClaimForm) {
    return <ClaimForm onClose={() => setShowClaimForm(false)} />;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 space-y-4 sm:space-y-0">
        <h1 className="text-2xl sm:text-4xl font-bold text-black">Investments</h1>
        <button
          onClick={() => setShowClaimForm(true)}
          className="bg-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 hover:bg-red-700 transition-colors flex items-center space-x-2 text-sm sm:text-base"
        >
          <AlertTriangle size={20} />
          <span>Report Claim</span>
        </button>
      </div>

      {/* Cumulative Portfolio Summary */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 sm:p-8 mb-8 sm:mb-12">
        <h2 className="text-lg sm:text-2xl font-semibold mb-4 sm:mb-6">Cumulative Portfolio Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-wide mb-2">Total Invested</p>
            <p className="text-xl sm:text-3xl font-bold">₹{(portfolioSummary.totalInvested / 100000).toFixed(1)}L</p>
          </div>
          <div>
            <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-wide mb-2">Current Value</p>
            <p className="text-xl sm:text-3xl font-bold">₹{(portfolioSummary.currentValue / 100000).toFixed(1)}L</p>
          </div>
          <div>
            <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-wide mb-2">Total Gain</p>
            <p className="text-xl sm:text-3xl font-bold text-green-400">+₹{(portfolioSummary.totalGain / 100000).toFixed(1)}L</p>
          </div>
          <div>
            <p className="text-gray-300 text-xs sm:text-sm uppercase tracking-wide mb-2">Gain Percentage</p>
            <p className="text-xl sm:text-3xl font-bold text-green-400">+{portfolioSummary.gainPercentage}%</p>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-2xl font-semibold mb-4 sm:mb-6">Portfolio Breakdown by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 p-4 sm:p-6 hover:border-black transition-colors cursor-pointer"
              onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-base sm:text-lg font-semibold">{category.name}</h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1">
                  {category.count} assets
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Invested</span>
                  <span className="font-medium">₹{(category.invested / 1000).toFixed(0)}K</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Current Value</span>
                  <span className="font-medium">₹{(category.currentValue / 1000).toFixed(0)}K</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Gain/Loss</span>
                  <div className="flex items-center space-x-2">
                    {category.gain >= 0 ? (
                      <TrendingUp size={16} className="text-green-600" />
                    ) : (
                      <TrendingDown size={16} className="text-red-600" />
                    )}
                    <span className={`font-medium ${category.gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {category.gain >= 0 ? '+' : ''}₹{(category.gain / 1000).toFixed(0)}K
                    </span>
                  </div>
                </div>
                
                <div className="pt-2 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Return</span>
                    <span className={`font-bold ${category.gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {category.gainPercentage > 0 ? '+' : ''}{category.gainPercentage}%
                    </span>
                  </div>
                </div>
              </div>

              {selectedCategory === category.name && (
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-2">
                  <p className="text-sm text-gray-600">Detailed breakdown coming soon...</p>
                  <button className="text-sm text-black hover:underline flex items-center space-x-1">
                    <FileText size={14} />
                    <span>View detailed report</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add New Investment */}
      <div className="text-center">
        <button className="bg-white border-2 border-black text-black px-6 sm:px-8 py-3 sm:py-4 hover:bg-black hover:text-white transition-colors duration-200 flex items-center space-x-2 mx-auto text-sm sm:text-base">
          <Plus size={20} />
          <span>Add New Investment</span>
        </button>
      </div>
    </div>
  );
};

export default Investments;