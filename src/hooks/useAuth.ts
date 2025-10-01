import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '../types';
import toast from 'react-hot-toast';

// Simple in-memory storage for demo purposes
const AUTH_STORAGE_KEY = 'family-care-auth';
const OTP_STORAGE_KEY = 'family-care-otp';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const sendOTP = async (phone: string, name: string) => {
    try {
      setLoading(true);
      
      // Generate OTP
      const otp = generateOTP();
      
      // Store OTP temporarily (in real app, this would be sent via SMS)
      localStorage.setItem(OTP_STORAGE_KEY, JSON.stringify({
        phone,
        name,
        otp,
        timestamp: Date.now()
      }));

      // Show OTP to user (in real app, this would be sent via SMS)
      toast.success(`รหัส OTP ของคุณคือ: ${otp}`, { duration: 10000 });
      
      return { success: true, otp }; // Remove otp in production
    } catch (error: any) {
      console.error('Error sending OTP:', error);
      toast.error('ไม่สามารถส่งรหัส OTP ได้');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (phone: string, otp: string) => {
    try {
      setLoading(true);
      
      // Get stored OTP
      const storedOTPData = localStorage.getItem(OTP_STORAGE_KEY);
      if (!storedOTPData) {
        throw new Error('ไม่พบรหัส OTP');
      }

      const { phone: storedPhone, name, otp: storedOTP, timestamp } = JSON.parse(storedOTPData);
      
      // Check if OTP is expired (5 minutes)
      if (Date.now() - timestamp > 5 * 60 * 1000) {
        localStorage.removeItem(OTP_STORAGE_KEY);
        throw new Error('รหัส OTP หมดอายุแล้ว');
      }

      // Verify OTP
      if (phone !== storedPhone || otp !== storedOTP) {
        throw new Error('รหัส OTP ไม่ถูกต้อง');
      }

      // Check if user exists
      const { data: existingUser, error: fetchError } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('phone', phone)
        .single();

      let userData: User;

      if (existingUser && !fetchError) {
        // Existing user - login
        userData = {
          id: existingUser.user_id,
          phone: existingUser.phone,
          name: existingUser.name,
          role: existingUser.role,
          family_id: existingUser.family_id,
          avatar: existingUser.avatar,
          created_at: existingUser.created_at,
          last_seen: existingUser.last_seen
        };

        // Update last seen
        await supabase
          .from('user_profiles')
          .update({ last_seen: new Date().toISOString() })
          .eq('user_id', userData.id);

        toast.success('เข้าสู่ระบบสำเร็จ');
      } else {
        // New user - register
        const userId = crypto.randomUUID();
        
        const { error: insertError } = await supabase
          .from('user_profiles')
          .insert({
            user_id: userId,
            phone,
            name,
            role: 'elderly', // Default role
            created_at: new Date().toISOString(),
            last_seen: new Date().toISOString()
          });

        if (insertError) throw insertError;

        userData = {
          id: userId,
          phone,
          name,
          role: 'elderly',
          created_at: new Date().toISOString()
        };

        toast.success('สมัครสมาชิกสำเร็จ');
      }

      // Store user session
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
      localStorage.removeItem(OTP_STORAGE_KEY);
      
      setUser(userData);
      return userData;

    } catch (error: any) {
      console.error('Error verifying OTP:', error);
      toast.error(error.message || 'ไม่สามารถยืนยันรหัส OTP ได้');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (role: 'elderly' | 'family') => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({ role })
        .eq('user_id', user.id);

      if (error) throw error;

      const updatedUser = { ...user, role };
      setUser(updatedUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
      
      toast.success('อัปเดตบทบาทสำเร็จ');
    } catch (error: any) {
      console.error('Error updating role:', error);
      toast.error('ไม่สามารถอัปเดตบทบาทได้');
    }
  };

  const signOut = async () => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(OTP_STORAGE_KEY);
      setUser(null);
      toast.success('ออกจากระบบสำเร็จ');
    } catch (error: any) {
      console.error('Error signing out:', error);
      toast.error('ไม่สามารถออกจากระบบได้');
    }
  };

  return {
    user,
    loading,
    sendOTP,
    verifyOTP,
    updateUserRole,
    signOut,
  };
}