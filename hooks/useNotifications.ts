import { useState, useEffect, useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchUnreadNotificationsCount, markNotificationAsRead } from '@/services/notification.service';

export function useNotifications() {
  const queryClient = useQueryClient();

  const { 
    data: unreadCount,
    isLoading,
    isError,
    refetch
  } = useQuery({
    queryKey: ['notificationsUnreadCount'],
    queryFn: fetchUnreadNotificationsCount,
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000, // Consider data stale after 30 seconds
  });

  const refreshUnreadCount = useCallback(() => {
    return refetch();
  }, [refetch]);

  const resetUnreadCount = useCallback(async () => {
    try {
      queryClient.setQueryData(['notificationsUnreadCount'], 0);
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      return true;
    } catch (error) {
      console.error("Error resetting unread count:", error);
      return false;
    }
  }, [queryClient]);

  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      const success = await markNotificationAsRead(notificationId);
      if (success) {
        const currentCount = queryClient.getQueryData<number>(['notificationsUnreadCount']) || 0;
        const newCount = Math.max(0, currentCount - 1);
        
        queryClient.setQueryData(['notificationsUnreadCount'], newCount);
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
      }
      return success;
    } catch (error) {
      console.error("Error marking notification as read:", error);
      return false;
    }
  }, [queryClient]);

  return {
    unreadCount: unreadCount?.count || 0,
    isLoading,
    isError,
    refreshUnreadCount,
    resetUnreadCount,
    markAsRead,
  };
}

export default useNotifications;
