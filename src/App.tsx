import React, { useState } from 'react';
import Welcome from './components/Welcome';
import Dashboard from './components/Dashboard';
import Investments from './components/Investments';
import Succession from './components/Succession';
import Navigation from './components/Navigation';
import NotificationBot from './components/NotificationBot';
import NotificationReminder from './components/NotificationReminder';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  pan: string;
  aadhaar: string;
  dateOfBirth: string;
  nomineeName: string;
  nomineePhone: string;
  isKycComplete: boolean;
}

function App() {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    email: '',
    phone: '',
    pan: '',
    aadhaar: '',
    dateOfBirth: '',
    nomineeName: '',
    nomineePhone: '',
    isKycComplete: false
  });

  const [currentPage, setCurrentPage] = useState<'dashboard' | 'investments' | 'succession'>('dashboard');
  const [showNotificationBot, setShowNotificationBot] = useState(false);
  const [showReminder, setShowReminder] = useState(false);

  const handleKycComplete = (profile: UserProfile) => {
    setUserProfile({ ...profile, isKycComplete: true });
    // Show reminder after 3 seconds for demo
    setTimeout(() => setShowReminder(true), 3000);
  };

  if (!userProfile.isKycComplete) {
    return <Welcome onKycComplete={handleKycComplete} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        onNotificationClick={() => setShowNotificationBot(true)}
      />
      <main className="pt-16 sm:pt-20 pb-20 md:pb-0">
        {currentPage === 'dashboard' && <Dashboard userProfile={userProfile} />}
        {currentPage === 'investments' && <Investments />}
        {currentPage === 'succession' && <Succession userProfile={userProfile} />}
      </main>
      
      <NotificationBot 
        isOpen={showNotificationBot} 
        onClose={() => setShowNotificationBot(false)} 
      />
      
      <NotificationReminder
        isVisible={showReminder}
        onClose={() => setShowReminder(false)}
        onPayNow={() => {
          alert('Redirecting to payment gateway...');
          setShowReminder(false);
        }}
      />
    </div>
  );
}

export default App;