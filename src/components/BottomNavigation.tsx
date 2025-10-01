import React from 'react';
import { Screen, UserMode } from '../types';

interface BottomNavigationProps {
  current: string;
  onNavigate: (screen: Screen) => void;
  userRole: UserMode;
}

export default function BottomNavigation({ current, onNavigate, userRole }: BottomNavigationProps) {
  const isElderly = userRole === 'elderly';
  const buttonSize = isElderly ? 'w-16 h-16' : 'w-12 h-12';
  const iconSize = isElderly ? 'w-8 h-8' : 'w-6 h-6';
  const textSize = isElderly ? 'text-xl' : 'text-base';
  const padding = isElderly ? 'p-6' : 'p-4';

  const homeIcon = isElderly ? (
    <svg viewBox="0 0 64 64" class={`${iconSize} text-white`}>
      <path d="M32 12 L12 28 L12 52 L24 52 L24 36 L40 36 L40 52 L52 52 L52 28 L32 12 Z" fill="currentColor"/>
      <rect x="28" y="42" width="8" height="10" fill="white" rx="2"/>
      <rect x="20" y="32" width="6" height="6" fill="white" rx="1"/>
      <rect x="38" y="32" width="6" height="6" fill="white" rx="1"/>
      <path d="M32 12 L28 16 L36 16 Z" fill="white" opacity="0.7"/>
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" class={iconSize} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9,22 9,12 15,12 15,22"/>
    </svg>
  );

  const settingsIcon = isElderly ? (
    <svg viewBox="0 0 64 64" class={`${iconSize} text-white`}>
      <circle cx="32" cy="32" r="12" fill="currentColor"/>
      <circle cx="32" cy="32" r="6" fill="white"/>
      <rect x="30" y="8" width="4" height="8" fill="currentColor" rx="2"/>
      <rect x="30" y="48" width="4" height="8" fill="currentColor" rx="2"/>
      <rect x="8" y="30" width="8" height="4" fill="currentColor" rx="2"/>
      <rect x="48" y="30" width="8" height="4" fill="currentColor" rx="2"/>
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" class={iconSize} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  );

  const helpIcon = isElderly ? (
    <svg viewBox="0 0 64 64" class={`${iconSize} text-white`}>
      <circle cx="32" cy="32" r="26" fill="currentColor"/>
      <path d="M24 24 Q24 16 32 16 Q40 16 40 24 Q40 28 36 30 L32 32 L32 36" stroke="white" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="32" cy="44" r="3" fill="white"/>
      <circle cx="48" cy="20" r="2" fill="white" opacity="0.6"/>
      <circle cx="16" cy="20" r="2" fill="white" opacity="0.6"/>
      <circle cx="48" cy="44" r="2" fill="white" opacity="0.6"/>
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" class={iconSize} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
      <circle cx="12" cy="17" r=".01"/>
    </svg>
  );

  return (
    <div class={`fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#e0e0e0] shadow-lg z-50 ${padding}`}>
      <div class="max-w-md mx-auto flex justify-around">
        <button 
          onClick={() => onNavigate('home')} 
          class="flex flex-col items-center gap-2"
        >
          <div class={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${current === 'home' ? 'bg-[#4a90e2] text-white' : 'bg-[#f0f0f0] text-[#666]'}`}>
            {homeIcon}
          </div>
          <span class={`${textSize} font-semibold ${current === 'home' ? 'text-[#4a90e2]' : 'text-[#666]'}`}>
            หน้าหลัก
          </span>
        </button>

        <button 
          onClick={() => onNavigate('settings')} 
          class="flex flex-col items-center gap-2"
        >
          <div class={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${current === 'settings' ? 'bg-[#4a90e2] text-white' : 'bg-[#f0f0f0] text-[#666]'}`}>
            {settingsIcon}
          </div>
          <span class={`${textSize} font-semibold ${current === 'settings' ? 'text-[#4a90e2]' : 'text-[#666]'}`}>
            ตั้งค่า
          </span>
        </button>

        <button 
          onClick={() => onNavigate('help')} 
          class="flex flex-col items-center gap-2"
        >
          <div class={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${current === 'help' ? 'bg-[#4a90e2] text-white' : 'bg-[#f0f0f0] text-[#666]'}`}>
            {helpIcon}
          </div>
          <span class={`${textSize} font-semibold ${current === 'help' ? 'text-[#4a90e2]' : 'text-[#666]'}`}>
            ช่วยเหลือ
          </span>
        </button>
      </div>
    </div>
  );
}