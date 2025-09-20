import React from 'react';
import { BarChart3, TrendingUp, Shield, Bell } from 'lucide-react';

interface NavigationProps {
  currentPage: 'dashboard' | 'investments' | 'succession';
  onPageChange: (page: 'dashboard' | 'investments' | 'succession') => void;
  onNotificationClick: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange, onNotificationClick }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'investments', label: 'Investments', icon: TrendingUp },
    { id: 'succession', label: 'Succession & Will', icon: Shield }
  ];

  return (
    <nav className="fixed top-0 w-full bg-white border-b-2 border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <h1 className="text-2xl font-bold text-black">Tejori</h1>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={onNotificationClick}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-black transition-colors duration-200"
            >
              <Bell size={20} />
              <span className="font-medium">Notifications</span>
            </button>
            
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id as any)}
                  className={`flex items-center space-x-2 px-4 py-2 transition-colors duration-200 ${
                    currentPage === item.id
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
          
          {/* Mobile Notification Button */}
          <button
            onClick={onNotificationClick}
            className="md:hidden p-2 text-gray-600 hover:text-black transition-colors"
          >
            <Bell size={24} />
          </button>
        </div>
      </div>
      
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 z-50">
        <div className="flex justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id as any)}
                className={`flex flex-col items-center py-2 px-4 transition-colors duration-200 ${
                  currentPage === item.id
                    ? 'text-blue-600'
                    : 'text-gray-600'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs mt-1 font-medium">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;