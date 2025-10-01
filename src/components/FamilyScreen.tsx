import React, { useState } from 'react';
import { ArrowLeft, Phone, Video, MessageCircle, UserPlus, Check, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useFamily } from '../hooks/useFamily';
import { Screen } from '../types';
import toast from 'react-hot-toast';

interface FamilyScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function FamilyScreen({ onNavigate }: FamilyScreenProps) {
  const { user } = useAuth();
  const { familyMembers, pendingRequests, sendMessage, respondToFamilyRequest } = useFamily(user?.id);
  const [showAddFamily, setShowAddFamily] = useState(false);

  if (!user) return null;

  const makeCall = (memberId: string) => {
    const member = familyMembers.find(m => m.id === memberId);
    toast.success(`กำลังโทรหา ${member?.name}...`);
  };

  const makeVideoCall = (memberId: string) => {
    const member = familyMembers.find(m => m.id === memberId);
    toast.success(`กำลังเริ่มวิดีโอคอลกับ ${member?.name}...`);
  };

  const startChat = (memberId: string) => {
    // Navigate to individual chat
    onNavigate('individualChat');
  };

  const sendGroupMessage = async () => {
    const message = prompt('พิมพ์ข้อความที่ต้องการส่งให้ทุกคน:');
    if (message && message.trim()) {
      // Send to all family members
      for (const member of familyMembers) {
        await sendMessage(member.id, message.trim(), true);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div className="flex-1 pb-24">
        {/* Header */}
        <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('home')} 
              className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-[#333]">ครอบครัว</h1>
              <p className="text-base text-[#666]">
                {familyMembers.length > 0 ? `${familyMembers.length} คน` : 'ยังไม่มีสมาชิก'}
              </p>
            </div>
            <button
              onClick={() => setShowAddFamily(true)}
              className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center shadow-lg"
            >
              <UserPlus className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Pending Requests */}
        {pendingRequests.length > 0 && (
          <div className="p-4">
            <h2 className="text-xl font-semibold text-[#333] mb-4">คำขอรอการอนุมัติ</h2>
            <div className="space-y-2">
              {pendingRequests.map((request) => (
                <div key={request.id} className="bg-[#fff3e0] border border-[#ffb74d] rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold text-[#333]">
                        คำขอจาก: {request.elderly_user_id === user.id ? 'ลูกหลาน' : 'ผู้สูงอายุ'}
                      </p>
                      <p className="text-base text-[#666]">ความสัมพันธ์: {request.relationship}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => respondToFamilyRequest(request.id, true)}
                        className="w-10 h-10 bg-[#81c784] rounded-full flex items-center justify-center"
                      >
                        <Check className="w-5 h-5 text-white" />
                      </button>
                      <button
                        onClick={() => respondToFamilyRequest(request.id, false)}
                        className="w-10 h-10 bg-[#ef5350] rounded-full flex items-center justify-center"
                      >
                        <X className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Family Members List */}
        <div className="p-4">
          {familyMembers.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center">
              <span className="text-6xl mb-4 block">👨‍👩‍👧‍👦</span>
              <h3 className="text-xl font-semibold text-[#333] mb-2">
                ยังไม่มีสมาชิกครอบครัว
              </h3>
              <p className="text-lg text-[#666] mb-4">
                เพิ่มสมาชิกครอบครัวเพื่อเริ่มดูแลสุขภาพร่วมกัน
              </p>
              <button
                onClick={() => setShowAddFamily(true)}
                className="bg-[#4a90e2] text-white px-6 py-3 rounded-2xl font-semibold"
              >
                เพิ่มสมาชิกครอบครัว
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {familyMembers.map((member) => (
                <div 
                  key={member.id}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
                >
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-2xl shadow-lg">
                      {member.role === 'elderly' ? '👴' : '👨‍👩‍👧‍👦'}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#81c784] rounded-full border-3 border-white shadow-sm"></div>
                  </div>
                  
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xl font-semibold text-[#333] truncate">
                        {member.name}
                      </h3>
                      <span className="text-sm text-[#999] whitespace-nowrap ml-2">
                        ออนไลน์
                      </span>
                    </div>
                    <p className="text-base text-[#666] truncate leading-relaxed">
                      {member.phone}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="w-2 h-2 rounded-full bg-[#81c784]"></div>
                      <span className="text-sm text-[#999]">
                        {member.role === 'elderly' ? 'ผู้สูงอายุ' : 'ลูกหลาน'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => makeCall(member.id)}
                      className="w-12 h-12 bg-[#81c784] rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg"
                    >
                      <Phone className="w-6 h-6 text-white" />
                    </button>
                    <button 
                      onClick={() => startChat(member.id)}
                      className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg"
                    >
                      <MessageCircle className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Group Actions */}
          {familyMembers.length > 0 && (
            <div className="mt-6 space-y-3">
              <button 
                onClick={sendGroupMessage}
                className="w-full bg-[#ff9800] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform"
              >
                <MessageCircle className="w-6 h-6" />
                ส่งข้อความให้ทุกคน
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Family Modal */}
      {showAddFamily && (
        <AddFamilyModal 
          onClose={() => setShowAddFamily(false)}
          userId={user.id}
        />
      )}
    </div>
  );
}

// Add Family Modal Component
function AddFamilyModal({ onClose, userId }: { onClose: () => void; userId: string }) {
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');
  const { sendFamilyRequest } = useFamily(userId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phone || !relationship) {
      toast.error('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    try {
      await sendFamilyRequest(phone, relationship);
      onClose();
    } catch (error) {
      // Error handled in hook
    }
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-[#333]">เพิ่มสมาชิกครอบครัว</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-lg font-medium text-[#333] mb-2">
              เบอร์โทรศัพท์
            </label>
            <input
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              required
              maxLength={12}
              className="w-full px-4 py-3 text-lg border-2 border-[#e0e0e0] rounded-2xl focus:border-[#4a90e2] focus:outline-none transition-colors"
              placeholder="081-234-5678"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-[#333] mb-2">
              ความสัมพันธ์
            </label>
            <select
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              required
              className="w-full px-4 py-3 text-lg border-2 border-[#e0e0e0] rounded-2xl focus:border-[#4a90e2] focus:outline-none transition-colors"
            >
              <option value="">เลือกความสัมพันธ์</option>
              <option value="ลูกชาย">ลูกชาย</option>
              <option value="ลูกสาว">ลูกสาว</option>
              <option value="หลาน">หลาน</option>
              <option value="พ่อ">พ่อ</option>
              <option value="แม่">แม่</option>
              <option value="ปู่">ปู่</option>
              <option value="ย่า">ย่า</option>
              <option value="ตา">ตา</option>
              <option value="ยาย">ยาย</option>
              <option value="อื่นๆ">อื่นๆ</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-[#666] py-3 rounded-2xl font-semibold"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#4a90e2] text-white py-3 rounded-2xl font-semibold"
            >
              ส่งคำขอ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}