import React, { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useExercise } from '../hooks/useExercise';
import { useFamily } from '../hooks/useFamily';
import BottomNavigation from './BottomNavigation';
import { Screen } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const { user } = useAuth();
  const { getTodayExercise, getWeeklyExerciseCount } = useExercise(user?.id);
  const { getElderlyMember } = useFamily(user?.family_id || '');

  if (!user) return null;

  const isElderly = user.role === 'elderly';
  const elderlyMember = getElderlyMember();
  const todayExercise = getTodayExercise();
  const weeklyExerciseCount = getWeeklyExerciseCount();

  const getExerciseRecommendation = (fatigue?: number | null) => {
    if (!fatigue) return "แนะนำ: เริ่มออกกำลังกายเบาๆ";
    if (fatigue <= 2) return "แนะนำ: ออกกำลังกาย 5-6 วัน/สัปดาห์";
    if (fatigue <= 3) return "แนะนำ: ออกกำลังกาย 4-5 วัน/สัปดาห์";
    if (fatigue <= 4) return "แนะนำ: ออกกำลังกาย 2-3 วัน/สัปดาห์";
    return "แนะนำ: พักผ่อนเพิ่มเติม ออกกำลังกายเบาๆ 1-2 วัน/สัปดาห์";
  };

  if (isElderly) {
    // Elderly Home Screen
    return (
      <div class="min-h-screen bg-[#f0f8ff] flex flex-col">
        <div class="flex-1 p-6 pb-32">
          {/* Header */}
          <div class="text-center mb-8 pt-8">
            <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center shadow-lg">
              <svg viewBox="0 0 64 64" class="w-10 h-10 text-white">
                <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
                <circle cx="32" cy="28" r="3" fill="white"/>
              </svg>
            </div>
            <h1 class="text-4xl font-semibold text-[#333] mb-2">Family Care</h1>
            <p class="text-xl text-[#666]">แอปดูแลสุขภาพสำหรับครอบครัว</p>
            <p class="text-lg text-[#999] mt-2">สวัสดี คุณ{user.name}</p>
          </div>

          {/* Main Buttons */}
          <div class="flex-1 flex flex-col gap-6 max-w-md mx-auto w-full">
            <button 
              onClick={() => onNavigate('exercise')} 
              class="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
            >
              <div class="flex items-center gap-6">
                <div class="w-20 h-20 bg-gradient-to-br from-[#81c784] to-[#66bb6a] rounded-full flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 64 64" class="w-14 h-14 text-white">
                    <circle cx="32" cy="16" r="6" fill="currentColor"/>
                    <path d="M32 24 L32 42" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
                    <path d="M25 30 L32 26 L39 30" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>
                    <path d="M32 42 L26 52 M32 42 L38 48" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
                  </svg>
                </div>
                <div class="text-left">
                  <h2 class="text-3xl font-semibold text-[#333]">ออกกำลังกาย</h2>
                  <p class="text-xl text-[#666] mt-1">เริ่มต้นวันใหม่<br/>ด้วยการออกกำลังกาย</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => onNavigate('health')} 
              class="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
            >
              <div class="flex items-center gap-6">
                <div class="w-20 h-20 bg-gradient-to-br from-[#4a90e2] to-[#3f7bd9] rounded-full flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 64 64" class="w-14 h-14 text-white">
                    <rect x="10" y="14" width="44" height="42" rx="6" fill="currentColor"/>
                    <rect x="12" y="18" width="40" height="36" fill="white" rx="4"/>
                    <circle cx="32" cy="46" r="4.5" fill="#ff6b9d"/>
                    <text x="32" y="48.5" text-anchor="middle" font-size="4" fill="white" font-weight="bold">15</text>
                  </svg>
                </div>
                <div class="text-left">
                  <h2 class="text-3xl font-semibold text-[#333]">บันทึกสุขภาพ</h2>
                  <p class="text-xl text-[#666] mt-1">ตรวจสอบสุขภาพและบันทึกข้อมูล</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => onNavigate('family')} 
              class="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
            >
              <div class="flex items-center gap-6">
                <div class="w-20 h-20 bg-gradient-to-br from-[#ff9800] to-[#f57c00] rounded-full flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 64 64" class="w-14 h-14 text-white">
                    <rect x="18" y="10" width="28" height="44" rx="6" fill="currentColor"/>
                    <rect x="20" y="14" width="24" height="36" fill="white" rx="4"/>
                    <circle cx="32" cy="52" r="1.5" fill="rgba(255,255,255,0.2)"/>
                  </svg>
                </div>
                <div class="text-left">
                  <h2 class="text-3xl font-semibold text-[#333]">ติดต่อครอบครัว</h2>
                  <p class="text-xl text-[#666] mt-1">ส่งข้อความหาลูกหลาน</p>
                </div>
              </div>
            </button>
          </div>
        </div>
        <BottomNavigation current="home" onNavigate={onNavigate} userRole={user.role} />
      </div>
    );
  }

  // Family Home Screen
  return (
    <div class="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div class="flex-1 p-4 pb-32">
        {/* Header */}
        <div class="text-center mb-6 pt-8">
          <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 64 64" class="w-10 h-10 text-white">
              <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
              <circle cx="32" cy="28" r="3" fill="white"/>
            </svg>
          </div>
          <h1 class="text-2xl font-semibold text-[#333] mb-1">Family Care</h1>
          <p class="text-lg text-[#666]">ดูแลสุขภาพ{elderlyMember?.user.name || 'ครอบครัว'}</p>
        </div>

        {todayExercise && (
          <div class="bg-[#81c784] text-white rounded-2xl p-4 mb-4 text-center">
            <div class="w-10 h-10 mx-auto mb-2 bg-white/20 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 64 64" class="w-6 h-6 text-white">
                <circle cx="32" cy="32" r="28" fill="currentColor"/>
                <path d="M20 32 L28 40 L44 24" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              </svg>
            </div>
            <h3 class="text-lg font-semibold mb-1">{elderlyMember?.user.name || 'ผู้สูงอายุ'}ออกกำลังกายเสร็จแล้ว!</h3>
            <p class="text-sm opacity-90">{todayExercise.exercise_type} • {todayExercise.duration} นาที</p>
            <p class="text-xs opacity-75">บันทึกอัตโนมัติจากแอป</p>
          </div>
        )}

        {/* Health Status Card */}
        <div class="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-semibold text-[#333]">สุขภาพวันนี้</h2>
            <span class="text-sm text-[#666]">{todayExercise ? 'เพิ่งออกกำลังกายเสร็จ' : '2 ชั่วโมงที่แล้ว'}</span>
          </div>
          
          <div class="grid grid-cols-2 gap-3 mb-4">
            <div class="text-center">
              <div class={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${todayExercise ? 'bg-[#81c784]' : 'bg-[#ffb74d]'}`}>
                <svg viewBox="0 0 24 24" class="w-6 h-6 text-white" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
                </svg>
              </div>
              <p class="text-sm text-[#666]">ออกกำลังกายวันนี้</p>
              <p class={`text-xs font-semibold ${todayExercise ? 'text-[#81c784]' : 'text-[#ffb74d]'}`}>
                {todayExercise ? 'ทำแล้ว' : 'ยังไม่ทำ'}
              </p>
            </div>
            
            <div class="text-center">
              <div class="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 bg-[#ff9800]">
                <span class="text-white font-semibold">😴</span>
              </div>
              <p class="text-sm text-[#666]">ค่าความเหนื่อย</p>
              {todayExercise?.fatigue_level ? (
                <p class="text-xs font-semibold text-[#ff9800]">{todayExercise.fatigue_level}/5</p>
              ) : (
                <p class="text-xs font-semibold text-[#999]">ไม่ได้ออกกำลังกาย</p>
              )}
            </div>
          </div>

          {/* Exercise Days This Week */}
          <div class="bg-[#f0f8ff] rounded-xl p-3 mb-4">
            <div class="flex items-center justify-between">
              <span class="text-sm text-[#666]">ออกกำลังกายสัปดาห์นี้</span>
              <span class="text-lg font-semibold text-[#81c784]">{weeklyExerciseCount} วัน</span>
            </div>
          </div>

          {/* Exercise Recommendation */}
          <div class="bg-[#e8f5e8] rounded-xl p-3 mb-4">
            <p class="text-sm font-semibold text-[#81c784] text-center">
              {getExerciseRecommendation(todayExercise?.fatigue_level)}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div class="space-y-3">
          <button 
            onClick={() => onNavigate('family')} 
            class="w-full bg-[#4a90e2] text-white rounded-2xl p-4 flex items-center gap-4 shadow-lg active:scale-95 transition-transform"
          >
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </div>
            <div class="text-left">
              <h3 class="text-lg font-semibold">ติดต่อ{elderlyMember?.user.name || 'ผู้สูงอายุ'}</h3>
              <p class="text-sm opacity-90">ส่งข้อความและให้กำลังใจ</p>
            </div>
          </button>

          <div class="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onNavigate('health')} 
              class="bg-white border-2 border-[#e0e0e0] rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-transform"
            >
              <svg viewBox="0 0 24 24" class="w-6 h-6 text-[#81c784]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span class="text-sm font-semibold text-[#333]">ดูประวัติสุขภาพ</span>
            </button>
            
            <button 
              onClick={() => onNavigate('healthHistory')} 
              class="bg-white border-2 border-[#e0e0e0] rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-transform"
            >
              <svg viewBox="0 0 24 24" class="w-6 h-6 text-[#4a90e2]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/>
                <polyline points="17,6 23,6 23,12"/>
              </svg>
              <span class="text-sm font-semibold text-[#333]">สรุปรายเดือน</span>
            </button>
          </div>
        </div>

        {!todayExercise && (
          <div class="mt-4 bg-[#fff3e0] border border-[#ffb74d] rounded-2xl p-4">
            <div class="flex items-center gap-3">
              <svg viewBox="0 0 24 24" class="w-6 h-6 text-[#ffb74d]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
                <path d="M12 9v4"/>
                <path d="m12 17 .01 0"/>
              </svg>
              <div>
                <p class="text-sm font-semibold text-[#333]">แจ้งเตือน</p>
                <p class="text-sm text-[#666]">{elderlyMember?.user.name || 'ผู้สูงอายุ'}ยังไม่ได้ออกกำลังกายวันนี้</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <BottomNavigation current="home" onNavigate={onNavigate} userRole={user.role} />
    </div>
  );
}