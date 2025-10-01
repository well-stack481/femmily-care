import React, { useState, useEffect } from 'react';
import { ArrowLeft, Play, Pause, CheckCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useExercise } from '../hooks/useExercise';
import { Screen } from '../types';
import toast from 'react-hot-toast';

interface ExerciseScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface Exercise {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  difficulty: string;
  color: string;
  duration: number;
}

const exercises: Exercise[] = [
  {
    id: 'chair',
    title: 'ท่าออกกำลังกายด้วยการนั่งบนเก้าอี้',
    subtitle: '5-10 นาที',
    icon: '🪑',
    difficulty: 'ง่าย',
    color: '#81c784',
    duration: 5 * 60
  },
  {
    id: 'standing',
    title: 'ออกกำลังกายท่ายืน',
    subtitle: '10-15 นาที', 
    icon: '🧍',
    difficulty: 'ปานกลาง',
    color: '#4a90e2',
    duration: 10 * 60
  },
  {
    id: 'stretching',
    title: 'การยืดคลายเส้น',
    subtitle: '5-10 นาที',
    icon: '🧘',
    difficulty: 'ง่าย',
    color: '#ff9800',
    duration: 5 * 60
  },
  {
    id: 'test',
    title: 'Test 10 วินาที',
    subtitle: 'ทดสอบระบบ',
    icon: '⏱️',
    difficulty: 'ทดสอบ',
    color: '#9c27b0',
    duration: 10
  }
];

export default function ExerciseScreen({ onNavigate }: ExerciseScreenProps) {
  const { user } = useAuth();
  const { saveExerciseRecord } = useExercise(user?.id);
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showFatigueSelection, setShowFatigueSelection] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && currentExercise && !isCompleted) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev + 1 >= currentExercise.duration) {
            setIsPlaying(false);
            setIsCompleted(true);
            setShowFatigueSelection(true);
            return currentExercise.duration;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isPlaying, currentExercise, isCompleted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startExercise = (exercise: Exercise) => {
    setCurrentExercise(exercise);
    setCurrentTime(0);
    setIsPlaying(false);
    setIsCompleted(false);
    setShowFatigueSelection(false);
  };

  const toggleExercise = () => {
    if (isCompleted) return;
    setIsPlaying(!isPlaying);
  };

  const stopEarly = () => {
    if (currentExercise && currentTime > (currentExercise.id === 'test' ? 2 : 60)) {
      setIsPlaying(false);
      setIsCompleted(true);
      setShowFatigueSelection(true);
    }
  };

  const resetExercise = () => {
    setCurrentExercise(null);
    setCurrentTime(0);
    setIsPlaying(false);
    setIsCompleted(false);
    setShowFatigueSelection(false);
  };

  const selectFatigue = async (fatigueLevel: number) => {
    if (!currentExercise || !user) return;

    try {
      await saveExerciseRecord({
        user_id: user.id,
        exercise_type: currentExercise.title,
        duration: Math.floor(currentTime / 60),
        completed: true,
        difficulty: currentExercise.difficulty,
        fatigue_level: fatigueLevel,
        date: new Date().toISOString().split('T')[0],
      });

      toast.success('บันทึกการออกกำลังกายสำเร็จ!');
      onNavigate('home');
    } catch (error) {
      // Error handled in hook
    }
  };

  if (!user) return null;

  // Fatigue Rating Screen
  if (showFatigueSelection && currentExercise) {
    return (
      <div class="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
        <div class="flex items-center gap-4 mb-8 pt-8">
          <div class="w-12 h-12"></div>
          <h1 class="text-3xl font-semibold text-[#333]">ระดับความเหนื่อย</h1>
        </div>

        <div class="bg-[#81c784] text-white rounded-3xl p-6 mb-8 text-center">
          <CheckCircle class="w-16 h-16 mx-auto mb-4" />
          <h2 class="text-2xl font-semibold mb-2">เยี่ยมมาก! ออกกำลังกายเสร็จแล้ว</h2>
          <p class="text-lg opacity-90">ใช้เวลา {Math.floor(currentTime / 60)} นาที</p>
        </div>

        <div class="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <h3 class="text-2xl font-semibold text-[#333] mb-4 text-center">
            คุณรู้สึกเหนื่อยแค่ไหนหลังออกกำลังกาย?
          </h3>
          <p class="text-lg text-[#666] mb-6 text-center">
            กรุณาเลือกระดับความเหนื่อยของคุณ
          </p>
          
          <div class="space-y-3">
            {[1, 2, 3, 4, 5].map((level) => (
              <button 
                key={level}
                onClick={() => selectFatigue(level)} 
                class="w-full bg-[#f8f9fa] hover:bg-[#e9ecef] border-2 border-[#e0e0e0] hover:border-[#4a90e2] rounded-2xl p-4 transition-all active:scale-95"
              >
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {level}
                  </div>
                  <div class="text-left flex-1">
                    <p class="text-xl font-semibold text-[#333]">
                      ระดับ {level} - {
                        level === 1 ? 'เหนื่อยน้อยมาก (สดชื่น)' :
                        level === 2 ? 'เหนื่อยเล็กน้อย' :
                        level === 3 ? 'เหนื่อยปานกลาง' :
                        level === 4 ? 'เหนื่อยมาก' :
                        'เหนื่อยมากที่สุด (หอบหายใจ)'
                      }
                    </p>
                    <p class="text-base text-[#666]">
                      {
                        level === 1 ? 'รู้สึกดี พร้อมทำกิจกรรมต่อ' :
                        level === 2 ? 'เหนื่อยเล็กน้อย แต่ยังสบาย' :
                        level === 3 ? 'เหนื่อยพอควร หายใจหนักเล็กน้อย' :
                        level === 4 ? 'เหนื่อยมาก หายใจหนัก' :
                        'เหนื่อยมากที่สุด ต้องพักผ่อน'
                      }
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          <div class="mt-6 bg-[#fff3e0] border border-[#ffb74d] rounded-2xl p-4">
            <p class="text-base text-[#333] text-center">
              💡 ข้อมูลนี้จะช่วยให้เราปรับโปรแกรมการออกกำลังกายให้เหมาะสมกับคุณมากขึ้น
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Exercise Session Screen
  if (currentExercise) {
    const progress = (currentTime / currentExercise.duration) * 100;

    return (
      <div class="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
        <div class="flex items-center gap-4 mb-8 pt-8">
          <button 
            onClick={resetExercise} 
            class="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <ArrowLeft class="w-6 h-6" />
          </button>
          <h1 class="text-3xl font-semibold text-[#333]">{currentExercise.title}</h1>
        </div>

        {isCompleted && !showFatigueSelection && (
          <div class="bg-[#81c784] text-white rounded-3xl p-6 mb-6 text-center">
            <CheckCircle class="w-16 h-16 mx-auto mb-4" />
            <h2 class="text-2xl font-semibold mb-2">เยี่ยมมาก! ออกกำลังกายครบแล้ว</h2>
            <p class="text-lg opacity-90">กรุณาเลือกระดับความเหนื่อย</p>
          </div>
        )}

        {/* Video Player Mock */}
        <div class="bg-black rounded-3xl mb-8 relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
          <div class="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div class="text-center">
              <div class="mb-4 text-white flex justify-center">
                <span class="text-6xl">{currentExercise.icon}</span>
              </div>
              <h3 class="text-2xl text-white mb-2">
                {currentExercise.id === 'test' ? 'ทดสอบระบบการบันทึก' : 'วิดีโอแนะนำการออกกำลังกาย'}
              </h3>
              <p class="text-lg text-gray-300">{currentExercise.subtitle}</p>
              
              <div class="mt-6">
                <div class="text-4xl font-bold text-white mb-2">
                  {formatTime(currentTime)} / {formatTime(currentExercise.duration)}
                </div>
                
                <div class="w-64 h-3 bg-gray-600 rounded-full mx-auto overflow-hidden">
                  <div 
                    class="h-full bg-[#81c784] transition-all duration-1000 ease-out" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <div class="flex items-center justify-center gap-6">
              <button 
                onClick={toggleExercise}
                disabled={isCompleted}
                class="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
              >
                {isPlaying ? <Pause class="w-8 h-8" /> : <Play class="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Exercise Info */}
        <div class="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h3 class="text-2xl font-semibold text-[#333] mb-4">รายละเอียดการออกกำลังกาย</h3>
          <div class="space-y-4">
            <div class="flex items-center gap-4">
              <div class="w-8 h-8 bg-[#81c784] rounded-full flex items-center justify-center">
                <span class="text-white font-semibold">⏱</span>
              </div>
              <div>
                <p class="text-xl font-semibold text-[#333]">ระยะเวลา</p>
                <p class="text-lg text-[#666]">
                  {currentExercise.id === 'test' 
                    ? `${currentExercise.duration} วินาที` 
                    : `${Math.floor(currentExercise.duration / 60)} นาที`}
                </p>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-8 h-8 bg-[#ff9800] rounded-full flex items-center justify-center">
                <span class="text-white font-semibold">📊</span>
              </div>
              <div>
                <p class="text-xl font-semibold text-[#333]">ความคืบหน้า</p>
                <p class="text-lg text-[#666]">{Math.round(progress)}% เสร็จสิ้น</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div class="mt-auto space-y-4">
          {!isCompleted ? (
            <>
              <button 
                onClick={toggleExercise} 
                class="w-full bg-[#81c784] text-white rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
              >
                {isPlaying ? 'หยุดชั่วคราว' : 'เริ่มออกกำลังกาย'}
              </button>
              
              {((currentExercise.id === 'test' && currentTime > 2) || (currentExercise.id !== 'test' && currentTime > 60)) && (
                <button 
                  onClick={stopEarly} 
                  class="w-full bg-[#ff9800] text-white rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
                >
                  เสร็จสิ้นการออกกำลังกาย
                </button>
              )}
            </>
          ) : (
            <button 
              onClick={resetExercise} 
              class="w-full bg-[#4a90e2] text-white rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
            >
              ออกกำลังกายท่าอื่น
            </button>
          )}
          
          <button 
            onClick={resetExercise} 
            class="w-full bg-white text-[#333] border-2 border-[#e0e0e0] rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
          >
            เลือกท่าออกกำลังกายอื่น
          </button>
        </div>
      </div>
    );
  }

  // Exercise Selection Screen
  return (
    <div class="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
      <div class="flex items-center gap-4 mb-8 pt-8">
        <button 
          onClick={() => onNavigate('home')} 
          class="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
        >
          <ArrowLeft class="w-6 h-6" />
        </button>
        <h1 class="text-3xl font-semibold text-[#333]">ออกกำลังกาย</h1>
      </div>

      <div class="flex-1">
        <h2 class="text-2xl font-semibold text-[#333] mb-6">เลือกประเภทการออกกำลังกาย</h2>
        
        <div class="space-y-4">
          {exercises.map(exercise => (
            <button 
              key={exercise.id}
              onClick={() => startExercise(exercise)} 
              class="w-full bg-white rounded-3xl p-6 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
            >
              <div class="flex items-center gap-6">
                <div 
                  class="w-20 h-20 rounded-3xl flex items-center justify-center"
                  style={{ 
                    backgroundColor: `${exercise.color}20`, 
                    color: exercise.color 
                  }}
                >
                  <span class="text-4xl">{exercise.icon}</span>
                </div>
                <div class="text-left flex-1">
                  <h3 class="text-2xl font-semibold text-[#333] mb-1">{exercise.title}</h3>
                  <p class="text-lg text-[#666]">{exercise.subtitle}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div class="mt-8 bg-gradient-to-r from-[#81c784] to-[#4a90e2] rounded-3xl p-6 text-white text-center">
          <div class="text-4xl mb-3">💪</div>
          <h3 class="text-2xl font-semibold mb-2">เริ่มต้นวันใหม่<br/>ด้วยการออกกำลังกาย</h3>
          <p class="text-lg opacity-90">การเคลื่อนไหวเพียงเล็กน้อยก็ดีต่อสุขภาพแล้ว</p>
        </div>
      </div>
    </div>
  );
}