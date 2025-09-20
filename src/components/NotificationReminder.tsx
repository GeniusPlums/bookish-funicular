import React from 'react';
import { Clock, CreditCard, X } from 'lucide-react';

interface NotificationReminderProps {
  isVisible: boolean;
  onClose: () => void;
  onPayNow: () => void;
}

const NotificationReminder: React.FC<NotificationReminderProps> = ({ 
  isVisible, 
  onClose, 
  onPayNow 
}) => {
  if (!isVisible) return null;

  return (
    <div className="fixed top-24 right-6 bg-white border-2 border-black shadow-lg max-w-sm z-40">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Clock size={20} className="text-blue-600" />
            <span className="font-semibold text-sm">Payment Reminder</span>
          </div>
          <button onClick={onClose} className="text-gray-600 hover:text-black">
            <X size={16} />
          </button>
        </div>
        
        <div className="space-y-3">
          <p className="text-sm text-gray-800">
            ⏰ <strong>Reminder:</strong> Your LIC premium of <strong>₹12,500</strong> is due on <strong>12th Sept</strong>.
          </p>
          <p className="text-xs text-gray-600">
            Next reminder: in 4 days.
          </p>
          
          <div className="flex space-x-2">
            <button
              onClick={onPayNow}
              className="flex-1 bg-blue-600 text-white py-2 px-3 text-sm hover:bg-blue-700 transition-colors flex items-center justify-center space-x-1"
            >
              <CreditCard size={14} />
              <span>Pay Now</span>
            </button>
            <button
              onClick={onClose}
              className="px-3 py-2 text-sm text-gray-600 hover:text-black transition-colors"
            >
              Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationReminder;