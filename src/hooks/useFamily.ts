import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { User, FamilyConnection, ChatMessage } from '../types';
import toast from 'react-hot-toast';

export function useFamily(userId?: string) {
  const [familyMembers, setFamilyMembers] = useState<User[]>([]);
  const [pendingRequests, setPendingRequests] = useState<FamilyConnection[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    fetchFamilyMembers();
    fetchPendingRequests();
    fetchChatMessages();

    // Subscribe to realtime updates
    const familySubscription = supabase
      .channel(`family-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'family_connections' },
        () => {
          fetchFamilyMembers();
          fetchPendingRequests();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages' },
        () => fetchChatMessages()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(familySubscription);
    };
  }, [userId]);

  const fetchFamilyMembers = async () => {
    if (!userId) return;

    try {
      // Get accepted family connections
      const { data: connections, error: connectionsError } = await supabase
        .from('family_connections')
        .select('*')
        .or(`elderly_user_id.eq.${userId},family_user_id.eq.${userId}`)
        .eq('status', 'accepted');

      if (connectionsError) throw connectionsError;

      if (!connections || connections.length === 0) {
        setFamilyMembers([]);
        return;
      }

      // Get user IDs of family members
      const memberIds = connections.map(conn => 
        conn.elderly_user_id === userId ? conn.family_user_id : conn.elderly_user_id
      );

      // Fetch user profiles
      const { data: profiles, error: profilesError } = await supabase
        .from('user_profiles')
        .select('*')
        .in('user_id', memberIds);

      if (profilesError) throw profilesError;

      const members = profiles?.map(profile => ({
        id: profile.user_id,
        phone: profile.phone,
        name: profile.name,
        role: profile.role,
        family_id: profile.family_id,
        avatar: profile.avatar,
        created_at: profile.created_at,
        last_seen: profile.last_seen
      })) || [];

      setFamilyMembers(members);
    } catch (error) {
      console.error('Error fetching family members:', error);
      toast.error('ไม่สามารถโหลดข้อมูลสมาชิกครอบครัวได้');
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingRequests = async () => {
    if (!userId) return;

    try {
      const { data, error } = await supabase
        .from('family_connections')
        .select(`
          *,
          elderly_profile:user_profiles!family_connections_elderly_user_id_fkey(*),
          family_profile:user_profiles!family_connections_family_user_id_fkey(*)
        `)
        .or(`elderly_user_id.eq.${userId},family_user_id.eq.${userId}`)
        .eq('status', 'pending');

      if (error) throw error;
      setPendingRequests(data || []);
    } catch (error) {
      console.error('Error fetching pending requests:', error);
    }
  };

  const fetchChatMessages = async () => {
    if (!userId) return;

    try {
      const { data, error } = await supabase
        .from('messages')
        .select(`
          *,
          sender:user_profiles!messages_sender_id_fkey(*)
        `)
        .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
        .order('created_at', { ascending: true })
        .limit(100);

      if (error) throw error;
      setChatMessages(data || []);
    } catch (error) {
      console.error('Error fetching chat messages:', error);
    }
  };

  const searchUserByPhone = async (phone: string) => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('phone', phone)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          throw new Error('ไม่พบผู้ใช้ที่มีเบอร์โทรศัพท์นี้');
        }
        throw error;
      }

      return {
        id: data.user_id,
        phone: data.phone,
        name: data.name,
        role: data.role,
        family_id: data.family_id,
        avatar: data.avatar,
        created_at: data.created_at,
        last_seen: data.last_seen
      };
    } catch (error: any) {
      console.error('Error searching user:', error);
      throw error;
    }
  };

  const sendFamilyRequest = async (targetPhone: string, relationship: string) => {
    if (!userId) return;

    try {
      // Search for target user
      const targetUser = await searchUserByPhone(targetPhone);
      
      // Check if connection already exists
      const { data: existingConnection } = await supabase
        .from('family_connections')
        .select('*')
        .or(
          `and(elderly_user_id.eq.${userId},family_user_id.eq.${targetUser.id}),and(elderly_user_id.eq.${targetUser.id},family_user_id.eq.${userId})`
        )
        .single();

      if (existingConnection) {
        throw new Error('มีการเชื่อมต่อกับผู้ใช้นี้แล้ว');
      }

      // Create family connection request
      const { error } = await supabase
        .from('family_connections')
        .insert({
          elderly_user_id: targetUser.role === 'elderly' ? targetUser.id : userId,
          family_user_id: targetUser.role === 'family' ? targetUser.id : userId,
          relationship,
          status: 'pending'
        });

      if (error) throw error;

      toast.success('ส่งคำขอเชื่อมต่อครอบครัวแล้ว');
      fetchPendingRequests();
    } catch (error: any) {
      console.error('Error sending family request:', error);
      toast.error(error.message || 'ไม่สามารถส่งคำขอได้');
      throw error;
    }
  };

  const respondToFamilyRequest = async (connectionId: string, accept: boolean) => {
    try {
      const { error } = await supabase
        .from('family_connections')
        .update({ status: accept ? 'accepted' : 'declined' })
        .eq('id', connectionId);

      if (error) throw error;

      toast.success(accept ? 'ยอมรับคำขอแล้ว' : 'ปฏิเสธคำขอแล้ว');
      fetchFamilyMembers();
      fetchPendingRequests();
    } catch (error: any) {
      console.error('Error responding to family request:', error);
      toast.error('ไม่สามารถตอบกลับคำขอได้');
    }
  };

  const sendMessage = async (receiverId: string, message: string, isGroup: boolean = false) => {
    if (!userId) return;

    try {
      const { error } = await supabase
        .from('messages')
        .insert({
          sender_id: userId,
          receiver_id: receiverId,
          message,
          message_type: 'text',
          is_group: isGroup,
        });

      if (error) throw error;
      toast.success('ส่งข้อความสำเร็จ');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('ไม่สามารถส่งข้อความได้');
    }
  };

  return {
    familyMembers,
    pendingRequests,
    chatMessages,
    loading,
    searchUserByPhone,
    sendFamilyRequest,
    respondToFamilyRequest,
    sendMessage,
    refetch: fetchFamilyMembers,
  };
}