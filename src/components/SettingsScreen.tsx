import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useFamily } from '../hooks/useFamily';
import { ArrowLeft, Copy, Check } from 'lucide-react';
import BottomNavigation from './BottomNavigation';
import { Screen } from '../types';
import toast from 'react-hot-toast';

interface SettingsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  const { user, signOut } = useAuth();
  const { getFamilyCode } = useFamily(user?.family_id || '');
  const [familyCode, setFamilyCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    const loadFamilyCode = async () => {
      if (user?.role === 'elderly') {
        const code = await getFamilyCode();
        setFamilyCode(code);
      }
    };
    loadFamilyCode();
  }, [user, getFamilyCode]);

  const handleCopyCode = async () => {
    if (familyCode) {
      try {
        await navigator.clipboard.writeText(familyCode);
        setCopied(true);
        toast.success('คัดลอกรหัสครอบครัวแล้ว');
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        toast.error('ไม่สามารถคัดลอกได้');
      }
    }
  };

  const handleSignOut = async () => {
    if (confirm('ต้องการออกจากระบบหรือไม่?')) {
      await signOut();
    }
  };

  if (!user) return null;

  return (
    <div class="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div class="flex-1 p-6 pb-32">
        {/* Header */}
        <div class="flex items-center gap-4 mb-6 pt-8">
          <button 
            onClick={() => onNavigate('home')} 
            class="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <ArrowLeft class="w-6 h-6" />
          </button>
          <div>
            <h1 class="text-3xl font-semibold text-[#333]">ตั้งค่า</h1>
            <p class="text-lg text-[#666]">จัดการการใช้งาน</p>
          </div>
        </div>

        {/* User Profile */}
        <div class="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h2 class="text-2xl font-semibold text-[#333] mb-4">ข้อมูลผู้ใช้</h2>
          <div class="flex items-center gap-4 mb-4">
            <div class="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center">
              <span class="text-2xl">{user.role === 'elderly' ? '👴' : '👨‍👩‍👧‍👦'}</span>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-[#333]">{user.name}</h3>
              <p class="text-lg text-[#666]">{user.email}</p>
              <p class="text-base text-[#999]">
                {user.role === 'elderly' ? 'ผู้สูงอายุ' : 'ลูกหลาน/ผู้ดูแล'}
              </p>
            </div>
          </div>
          
          {user.phone && (
            <p class="text-lg text-[#666] mb-2">📞 {user.phone}</p>
          )}
        </div>

        {/* Family Code (Elderly only) */}
        {user.role === 'elderly' && familyCode && (
          <div class="bg-white rounded-2xl p-6 shadow-lg mb-6">
            <h2 class="text-2xl font-semibold text-[#333] mb-4">รหัสครอบครัว</h2>
            <p class="text-lg text-[#666] mb-4">
              ส่งรหัสนี้ให้ลูกหลานเพื่อเชื่อมต่อแอป
            </p>
            <div class="bg-[#f0f8ff] border-2 border-[#4a90e2] rounded-2xl p-4 mb-4">
              <div class="flex items-center justify-between">
                <span class="text-3xl font-mono font-bold text-[#4a90e2]">
                  {familyCode}
                </span>
                <button
                  onClick={handleCopyCode}
                  class="flex items-center gap-2 bg-[#4a90e2] text-white px-4 py-2 rounded-xl active:scale-95 transition-transform"
                >
                  {copied ? <Check class="w-5 h-5" /> : <Copy class="w-5 h-5" />}
                  <span class="text-sm font-semibold">
                    {copied ? 'คัดลอกแล้ว' : 'คัดลอก'}
                  </span>
                </button>
              </div>
            </div>
            <p class="text-base text-[#666]">
              ลูกหลานสามารถใช้รหัสนี้สมัครสมาชิกและเชื่อมต่อเข้ามาดูแลคุณได้
            </p>
          </div>
        )}

        {/* App Settings */}
        <div class="space-y-4">
          <button 
            onClick={() => onNavigate('profile')} 
            class="w-full bg-white rounded-2xl p-6 shadow-lg border-2 border-[#e0e0e0] active:scale-95 transition-transform"
          >
            <div class="flex items-center gap-4">
              <span class="text-3xl">👤</span>
              <div class="text-left">
                <h3 class="text-xl font-semibold text-[#333]">แก้ไขข้อมูลส่วนตัว</h3>
                <p class="text-lg text-[#666]">เปลี่ยนชื่อ เบอร์โทร</p>
              </div>
            </div>
          </button>

          <button class="w-full bg-white rounded-2xl p-6 shadow-lg border-2 border-[#e0e0e0] active:scale-95 transition-transform">
            <div class="flex items-center gap-4">
              <span class="text-3xl">🔊</span>
              <div class="text-left">
                <h3 class="text-xl font-semibold text-[#333]">เสียงและการแจ้งเตือน</h3>
                <p class="text-lg text-[#666]">ปรับระดับเสียงและการสั่น</p>
              </div>
            </div>
          </button>

          <button class="w-full bg-white rounded-2xl p-6 shadow-lg border-2 border-[#e0e0e0] active:scale-95 transition-transform">
            <div class="flex items-center gap-4">
              <span class="text-3xl">🎨</span>
              <div class="text-left">
                <h3 class="text-xl font-semibold text-[#333]">รูปแบบการแสดงผล</h3>
                <p class="text-lg text-[#666]">ปรับขนาดตัวอักษรและสี</p>
              </div>
            </div>
          </button>

          <button 
            onClick={() => onNavigate('help')} 
            class="w-full bg-white rounded-2xl p-6 shadow-lg border-2 border-[#e0e0e0] active:scale-95 transition-transform"
          >
            <div class="flex items-center gap-4">
              <span class="text-3xl">❓</span>
              <div class="text-left">
                <h3 class="text-xl font-semibold text-[#333]">ช่วยเหลือ</h3>
                <p class="text-lg text-[#666]">คู่มือการใช้งานและติดต่อ</p>
              </div>
            </div>
          </button>

          {/* Sign Out Button */}
          <button 
            onClick={handleSignOut}
            class="w-full bg-[#ef5350] text-white rounded-2xl p-6 shadow-lg active:scale-95 transition-transform"
          >
            <div class="flex items-center justify-center gap-4">
              <span class="text-3xl">🚪</span>
              <div class="text-center">
                <h3 class="text-xl font-semibold">ออกจากระบบ</h3>
                <p class="text-lg opacity-90">ล็อกเอาต์ออกจากแอป</p>
              </div>
            </div>
          </button>
        </div>

        {/* App Info */}
        <div class="bg-white rounded-2xl p-6 shadow-lg mt-6">
          <h2 class="text-2xl font-semibold text-[#333] mb-4">เกี่ยวกับแอป</h2>
          <div class="space-y-2">
            <p class="text-lg text-[#666]"><span class="font-semibold">แอป:</span> Family Care</p>
            <p class="text-lg text-[#666]"><span class="font-semibold">เวอร์ชัน:</span> 1.0.0</p>
            <p class="text-lg text-[#666]"><span class="font-semibold">อัปเดตล่าสุด:</span> {new Date().toLocaleDateString('th-TH')}</p>
            <p class="text-lg text-[#666]"><span class="font-semibold">นักพัฒนา:</span> Family Care Team</p>
          </div>
        </div>
      </div>
      <BottomNavigation current="settings" onNavigate={onNavigate} userRole={user.role} />
    </div>
  );
}