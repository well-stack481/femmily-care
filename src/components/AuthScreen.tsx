import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function AuthScreen() {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    otp: '',
  });
  const [generatedOTP, setGeneratedOTP] = useState('');
  const { sendOTP, verifyOTP, loading } = useAuth();

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.phone || !formData.name) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    // Validate phone number format
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/[-\s]/g, ''))) {
      alert('กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (10 หลัก)');
      return;
    }

    try {
      const result = await sendOTP(formData.phone, formData.name);
      if (result.success) {
        setGeneratedOTP(result.otp || '');
        setStep('otp');
      }
    } catch (error) {
      // Error handled in hook
    }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.otp) {
      alert('กรุณากรอกรหัส OTP');
      return;
    }

    try {
      await verifyOTP(formData.phone, formData.otp);
    } catch (error) {
      // Error handled in hook
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData(prev => ({ ...prev, phone: formatted }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f8ff] via-[#e8f5e8] to-[#fff3e0] p-4 sm:p-6 flex flex-col">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 pt-12 sm:pt-20">
        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center shadow-lg">
          <svg viewBox="0 0 64 64" className="w-12 h-12 text-white">
            <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
            <circle cx="32" cy="28" r="3" fill="white"/>
          </svg>
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-[#333] mb-3 sm:mb-4 leading-tight tracking-wide" style={{ fontFamily: 'Kanit, Sarabun, sans-serif' }}>Family Care</h1>
        <p className="text-lg sm:text-2xl text-[#666]">แอปดูแลสุขภาพสำหรับครอบครัว</p>
      </div>

      {/* Auth Form */}
      <div className="flex-1 max-w-md mx-auto w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl">
          {step === 'phone' ? (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#333] mb-2">
                  เข้าสู่ระบบ / สมัครสมาชิก
                </h2>
                <p className="text-lg text-[#666]">
                  กรอกข้อมูลเพื่อรับรหัส OTP
                </p>
              </div>

              <form onSubmit={handlePhoneSubmit} className="space-y-4">
                <div>
                  <label className="block text-lg font-medium text-[#333] mb-2">
                    ชื่อ-นามสกุล
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 text-lg border-2 border-[#e0e0e0] rounded-2xl focus:border-[#4a90e2] focus:outline-none transition-colors"
                    placeholder="นายสมชาย ใจดี"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-[#333] mb-2">
                    เบอร์โทรศัพท์
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    required
                    maxLength={12}
                    className="w-full px-4 py-3 text-lg border-2 border-[#e0e0e0] rounded-2xl focus:border-[#4a90e2] focus:outline-none transition-colors"
                    placeholder="081-234-5678"
                  />
                  <p className="text-sm text-[#666] mt-1">
                    รูปแบบ: 081-234-5678
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#4a90e2] text-white rounded-2xl py-4 text-xl font-semibold shadow-lg active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'กำลังส่งรหัส OTP...' : 'ส่งรหัส OTP'}
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#333] mb-2">
                  ยืนยันรหัส OTP
                </h2>
                <p className="text-lg text-[#666]">
                  กรอกรหัส 6 หลักที่ได้รับ
                </p>
                <p className="text-base text-[#999] mt-2">
                  ส่งไปที่: {formData.phone}
                </p>
              </div>

              {/* Show OTP for demo */}
              {generatedOTP && (
                <div className="bg-[#e8f5e8] border-2 border-[#81c784] rounded-2xl p-4 mb-6 text-center">
                  <p className="text-sm text-[#666] mb-2">รหัส OTP ของคุณ (สำหรับทดสอบ):</p>
                  <p className="text-3xl font-bold text-[#81c784] font-mono">{generatedOTP}</p>
                </div>
              )}

              <form onSubmit={handleOTPSubmit} className="space-y-4">
                <div>
                  <label className="block text-lg font-medium text-[#333] mb-2">
                    รหัส OTP
                  </label>
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleInputChange}
                    required
                    maxLength={6}
                    className="w-full px-4 py-3 text-lg border-2 border-[#e0e0e0] rounded-2xl focus:border-[#4a90e2] focus:outline-none transition-colors text-center font-mono text-2xl"
                    placeholder="123456"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#81c784] text-white rounded-2xl py-4 text-xl font-semibold shadow-lg active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'กำลังยืนยัน...' : 'ยืนยันรหัส OTP'}
                </button>

                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="w-full bg-white text-[#666] border-2 border-[#e0e0e0] rounded-2xl py-3 text-lg font-semibold active:scale-95 transition-transform"
                >
                  กลับไปแก้ไขข้อมูล
                </button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => handlePhoneSubmit({ preventDefault: () => {} } as React.FormEvent)}
                  disabled={loading}
                  className="text-lg text-[#4a90e2] hover:underline disabled:opacity-50"
                >
                  ส่งรหัส OTP ใหม่
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}