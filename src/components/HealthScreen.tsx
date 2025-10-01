import React from 'react';
import { ArrowLeft, Calendar, TrendingUp } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useExercise } from '../hooks/useExercise';
import { Screen } from '../types';

interface HealthScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function HealthScreen({ onNavigate }: HealthScreenProps) {
  const { user } = useAuth();
  const { 
    getTodayExercise, 
    getWeeklyExerciseCount, 
    getMonthlyExerciseMinutes,
    getAverageFatigue 
  } = useExercise(user?.id);

  if (!user) return null;

  const todayExercise = getTodayExercise();
  const weeklyExerciseCount = getWeeklyExerciseCount();
  const monthlyMinutes = getMonthlyExerciseMinutes();
  const avgFatigue = getAverageFatigue();

  const getExerciseRecommendation = (fatigue?: number | null) => {
    if (!fatigue) return "แนะนำ: เริ่มออกกำลังกายเบาๆ";
    if (fatigue <= 2) return "แนะนำ: ออกกำลังกาย 5-6 วัน/สัปดาห์";
    if (fatigue <= 3) return "แนะนำ: ออกกำลังกาย 4-5 วัน/สัปดาห์";
    if (fatigue <= 4) return "แนะนำ: ออกกำลังกาย 2-3 วัน/สัปดาห์";
    return "แนะนำ: พักผ่อนเพิ่มเติม ออกกำลังกายเบาๆ 1-2 วัน/สัปดาห์";
  };

  const healthData = [
    { 
      label: 'ค่าความเหนื่อย', 
      value: avgFatigue ? `${avgFatigue}/5` : 'ไม่ได้ออกกำลังกาย', 
      emoji: '😴', 
      color: '#ff9800',
      source: todayExercise ? 'จากการออกกำลังกายวันนี้' : 'จากค่าเฉลี่ย'
    },
    { 
      label: 'ออกกำลังกายสัปดาห์นี้', 
      value: `${weeklyExerciseCount} วัน`, 
      emoji: '🏃‍♀️', 
      color: '#81c784',
      source: 'บันทึกอัตโนมัติ'
    },
  ];

  return (
    <div class="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
      {/* Header */}
      <div class="flex items-center gap-4 mb-8 pt-8">
        <button 
          onClick={() => onNavigate('home')} 
          class="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
        >
          <ArrowLeft class="w-6 h-6" />
        </button>
        <h1 class="text-3xl font-semibold text-[#333]">บันทึกสุขภาพ</h1>
      </div>

      {/* Today's Exercise Status */}
      {todayExercise ? (
        <div class="bg-[#81c784] text-white rounded-3xl p-6 shadow-lg mb-6">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" class="w-8 h-8 text-white" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22,4 12,14.01 9,11.01"/>
              </svg>
            </div>
            <div>
              <h2 class="text-2xl font-semibold">ออกกำลังกายวันนี้เรียบร้อย!</h2>
              <p class="text-lg opacity-90">ข้อมูลบันทึกอัตโนมัติ</p>
            </div>
          </div>
          <div class="bg-white/10 rounded-2xl p-4">
            <div class="grid grid-cols-2 gap-4 text-center">
              <div>
                <p class="text-sm opacity-90">ประเภท</p>
                <p class="text-lg font-semibold">{todayExercise.exercise_type}</p>
              </div>
              <div>
                <p class="text-sm opacity-90">ระยะเวลา</p>
                <p class="text-lg font-semibold">{todayExercise.duration} นาที</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div class="bg-[#fff3e0] border-2 border-[#ffb74d] rounded-3xl p-6 shadow-lg mb-6">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 bg-[#ffb74d] rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" class="w-8 h-8 text-white" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
            </div>
            <div>
              <h2 class="text-2xl font-semibold text-[#333]">ยังไม่ได้ออกกำลังกายวันนี้</h2>
              <p class="text-lg text-[#666]">เมื่อออกกำลังกายแล้ว ข้อมูลจะบันทึกอัตโนมัติ</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('exercise')} 
            class="w-full bg-[#ffb74d] text-white rounded-2xl py-4 text-xl font-semibold shadow-lg active:scale-95 transition-transform text-center flex items-center justify-center"
          >
            เริ่มออกกำลังกาย
          </button>
        </div>
      )}

      {/* Current Health Status */}
      <div class="bg-white rounded-3xl p-6 shadow-lg mb-6">
        <h2 class="text-2xl font-semibold text-[#333] mb-4">สุขภาพในวันนี้</h2>
        <div class="space-y-4">
          {healthData.map((item, index) => (
            <div key={index} class="flex items-center gap-4 p-4 bg-[#f8f9fa] rounded-2xl">
              <div 
                class="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: item.color }}
              >
                <span class="text-2xl">{item.emoji}</span>
              </div>
              <div class="flex-1">
                <p class="text-lg text-[#666]">{item.label}</p>
                <p class="text-xl font-semibold text-[#333]">{item.value}</p>
                <p class="text-sm text-[#999]">{item.source}</p>
              </div>
              <div 
                class="w-8 h-8 rounded-full" 
                style={{ backgroundColor: item.color }} 
                title="บันทึกอัตโนมัติ"
              ></div>
            </div>
          ))}
        </div>
        
        {/* Exercise Recommendation */}
        <div class="mt-4 p-4 bg-[#f0f8ff] rounded-2xl">
          <p class="text-lg font-semibold text-[#4a90e2] text-center">
            {getExerciseRecommendation(avgFatigue)}
          </p>
        </div>
      </div>

      {/* View History Buttons */}
      <div class="space-y-4">
        <button 
          onClick={() => onNavigate('healthHistory')} 
          class="w-full bg-[#4a90e2] text-white rounded-3xl py-6 flex items-center justify-center gap-4 shadow-lg active:scale-95 transition-transform"
        >
          <Calendar class="w-8 h-8" />
          <span class="text-2xl font-semibold">ดูข้อมูล 7 วันที่ผ่านมา</span>
        </button>
        
        <button 
          onClick={() => onNavigate('healthHistory')} 
          class="w-full bg-white text-[#333] border-2 border-[#e0e0e0] rounded-3xl py-6 flex items-center justify-center gap-4 shadow-lg active:scale-95 transition-transform"
        >
          <TrendingUp class="w-8 h-8" />
          <span class="text-2xl font-semibold">ดูข้อมูล 30 วันที่ผ่านมา</span>
        </button>
      </div>

      {/* Emergency Notice */}
      <div class="mt-6 bg-[#fff3e0] border-2 border-[#ff9800] rounded-3xl p-6">
        <p class="text-xl text-[#333] text-center">
          🚨 หากมีอาการผิดปกติ กรุณาติดต่อแพทย์ทันที
        </p>
      </div>
    </div>
  );
}