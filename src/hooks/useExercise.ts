import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { ExerciseRecord } from '../types';
import toast from 'react-hot-toast';

export function useExercise(userId?: string) {
  const [exerciseRecords, setExerciseRecords] = useState<ExerciseRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchExerciseRecords = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('exercise_records')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false });

      if (error) throw error;
      setExerciseRecords(data || []);
    } catch (error) {
      console.error('Error fetching exercise records:', error);
      toast.error('ไม่สามารถโหลดข้อมูลการออกกำลังกายได้');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExerciseRecords();
  }, [userId]);

  const saveExerciseRecord = async (record: Omit<ExerciseRecord, 'id' | 'created_at'>) => {
    try {
      const { data, error } = await supabase
        .from('exercise_records')
        .insert(record)
        .select()
        .single();

      if (error) throw error;

      setExerciseRecords(prev => [data, ...prev]);
      toast.success('บันทึกการออกกำลังกายสำเร็จ');
      return data;
    } catch (error) {
      console.error('Error saving exercise record:', error);
      toast.error('ไม่สามารถบันทึกการออกกำลังกายได้');
      throw error;
    }
  };

  const getTodayExercise = () => {
    const today = new Date().toISOString().split('T')[0];
    return exerciseRecords.find(record => 
      record.date === today && record.completed
    );
  };

  const getWeeklyExerciseCount = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    return exerciseRecords.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate >= oneWeekAgo && record.completed;
    }).length;
  };

  const getMonthlyExerciseMinutes = () => {
    const thisMonth = new Date();
    const monthRecords = exerciseRecords.filter(record => {
      const recordDate = new Date(record.date);
      return record.completed && 
             recordDate.getMonth() === thisMonth.getMonth() && 
             recordDate.getFullYear() === thisMonth.getFullYear();
    });
    
    return monthRecords.reduce((acc, record) => acc + (record.duration || 0), 0);
  };

  const getAverageFatigue = () => {
    const recentRecords = exerciseRecords
      .filter(record => record.completed && record.fatigue_level)
      .slice(0, 5);
    
    if (recentRecords.length === 0) return null;
    
    const totalFatigue = recentRecords.reduce((sum, record) => 
      sum + (record.fatigue_level || 0), 0
    );
    return Math.round(totalFatigue / recentRecords.length * 10) / 10;
  };

  return {
    exerciseRecords,
    loading,
    saveExerciseRecord,
    getTodayExercise,
    getWeeklyExerciseCount,
    getMonthlyExerciseMinutes,
    getAverageFatigue,
    refetch: fetchExerciseRecords,
  };
}