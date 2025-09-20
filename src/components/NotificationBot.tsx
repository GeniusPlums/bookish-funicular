import React, { useState } from 'react';
import { Bot, Bell, X, Check, Clock, Calendar } from 'lucide-react';

interface NotificationBotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NotificationSettings {
  types: string[];
  frequency: string;
  duration: string;
}

const NotificationBot: React.FC<NotificationBotProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'welcome' | 'types' | 'frequency' | 'duration' | 'confirmation'>('welcome');
  const [settings, setSettings] = useState<NotificationSettings>({
    types: [],
    frequency: '',
    duration: ''
  });

  const notificationTypes = [
    { id: 'insurance', label: 'Insurance Premium Expiry', emoji: '🛡️' },
    { id: 'sip', label: 'Mutual Fund SIP Due', emoji: '📈' },
    { id: 'claims', label: 'Claim Settlement Updates', emoji: '📋' },
    { id: 'succession', label: 'Succession / Will Alerts', emoji: '📜' },
    { id: 'all', label: 'All of the above', emoji: '✅' }
  ];

  const frequencies = [
    { id: 'daily', label: 'Daily' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'every4days', label: 'Every 4 days' }
  ];

  const durations = [
    { id: '7days', label: '7 days before' },
    { id: '3days', label: '3 days before' },
    { id: 'sameday', label: 'Same day only' }
  ];

  const handleTypeSelection = (typeIds: string[]) => {
    setSettings(prev => ({ ...prev, types: typeIds }));
    setStep('frequency');
  };

  const handleFrequencySelection = (frequency: string) => {
    setSettings(prev => ({ ...prev, frequency }));
    setStep('duration');
  };

  const handleDurationSelection = (duration: string) => {
    setSettings(prev => ({ ...prev, duration }));
    setStep('confirmation');
  };

  const getSelectedTypeLabels = () => {
    if (settings.types.includes('all')) {
      return ['Insurance Premiums', 'Mutual Fund SIPs', 'Claim Updates', 'Succession Alerts'];
    }
    return settings.types.map(typeId => {
      const type = notificationTypes.find(t => t.id === typeId);
      return type?.label.replace(' Expiry', '').replace(' Due', '').replace(' Updates', '').replace(' Alerts', '');
    });
  };

  const getFrequencyLabel = () => {
    const freq = frequencies.find(f => f.id === settings.frequency);
    return freq?.label.toLowerCase();
  };

  const getDurationLabel = () => {
    const dur = durations.find(d => d.id === settings.duration);
    return dur?.label.toLowerCase();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center p-2 sm:p-4 z-50">
      <div className="bg-white w-full max-w-md h-[90vh] sm:h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b-2 border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Tejori Assistant</h3>
              <p className="text-xs text-green-600">● Online</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-600 hover:text-black">
            <X size={20} />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Welcome Step */}
          {step === 'welcome' && (
            <>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
                  <p className="text-sm">
                    Hi 👋 Please set up your reminders so we can keep your investments safe.
                    <br /><br />
                    Which notifications would you like to receive?
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 ml-8 sm:ml-11">
                {notificationTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      if (type.id === 'all') {
                        handleTypeSelection(['insurance', 'sip', 'claims', 'succession']);
                      } else {
                        handleTypeSelection([type.id]);
                      }
                    }}
                    className="bg-white border-2 border-gray-200 p-3 text-left hover:border-black transition-colors text-sm"
                  >
                    {type.emoji} {type.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Types Confirmation */}
          {step === 'frequency' && (
            <>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
                  <p className="text-sm">
                    ✅ Great! You'll get reminders for:
                    <br /><br />
                    {getSelectedTypeLabels().map((label, index) => (
                      <span key={index}>
                        • {label}
                        {index < getSelectedTypeLabels().length - 1 && <br />}
                      </span>
                    ))}
                    <br /><br />
                    Now let's set how often you'd like to be reminded.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
                  <p className="text-sm">How often should we remind you before the due date?</p>
                </div>
              </div>

              <div className="flex flex-col space-y-2 ml-8 sm:ml-11">
                {frequencies.map((freq) => (
                  <button
                    key={freq.id}
                    onClick={() => handleFrequencySelection(freq.id)}
                    className="bg-white border-2 border-gray-200 p-3 text-left hover:border-black transition-colors text-sm"
                  >
                    {freq.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Duration Step */}
          {step === 'duration' && (
            <>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
                  <p className="text-sm">
                    ⏳ How many days in advance should we start reminding you?
                  </p>
                </div>
              </div>

              <div className="flex flex-col space-y-2 ml-8 sm:ml-11">
                {durations.map((duration) => (
                  <button
                    key={duration.id}
                    onClick={() => handleDurationSelection(duration.id)}
                    className="bg-white border-2 border-gray-200 p-3 text-left hover:border-black transition-colors text-sm"
                  >
                    {duration.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Confirmation Step */}
          {step === 'confirmation' && (
            <>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
                  <p className="text-sm">
                    ✅ Your notification preferences are saved!
                    <br /><br />
                    You'll now get:
                    <br />
                    • {getSelectedTypeLabels().join(' & ')} reminders
                    <br />
                    • {getFrequencyLabel()}
                    <br />
                    • Starting {getDurationLabel()}
                    <br /><br />
                    Do you want to edit these anytime? Just click the notification bell icon.
                  </p>
                </div>
              </div>

              <div className="ml-8 sm:ml-11">
                <button
                  onClick={onClose}
                  className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 transition-colors text-sm"
                >
                  Got it!
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationBot;