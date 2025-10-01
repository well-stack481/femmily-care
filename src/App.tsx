import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';
import AuthScreen from './components/AuthScreen';
import HomeScreen from './components/HomeScreen';
import ExerciseScreen from './components/ExerciseScreen';
import HealthScreen from './components/HealthScreen';
import FamilyScreen from './components/FamilyScreen';
import SettingsScreen from './components/SettingsScreen';
import { Screen } from './types';

export default function App() {
  const { user, loading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f0f8ff] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <svg viewBox="0 0 64 64" className="w-10 h-10 text-white">
              <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
              <circle cx="32" cy="28" r="3" fill="white"/>
            </svg>
          </div>
          <h1 className="text-3xl font-semibold text-[#333] mb-2">Family Care</h1>
          <p className="text-xl text-[#666]">กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'exercise':
        return <ExerciseScreen onNavigate={handleNavigate} />;
      case 'health':
        return <HealthScreen onNavigate={handleNavigate} />;
      case 'family':
        return <FamilyScreen onNavigate={handleNavigate} />;
      case 'settings':
        return <SettingsScreen onNavigate={handleNavigate} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff]">
      <div className="w-full max-w-md mx-auto bg-white min-h-screen relative">
        {renderScreen()}
      </div>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
            fontSize: '16px',
            borderRadius: '12px',
            padding: '12px 20px',
          },
        }}
      />
    </div>
  );
}