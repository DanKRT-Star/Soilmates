import { create } from 'zustand';
import { toast } from 'sonner';
import type { FollowState } from '@/types/store';
import { persist } from 'zustand/middleware';
import { followService } from '@/services/followService';

export const useFollowStore = create<FollowState>()(
  persist(
    (set, get) => ({
      followers: [],
      followings: [],
      requests: [],
      loading: false,
      sentrequests: [],

      reset: () =>
      set({
        followers: [],
        followings: [],
        requests: [],
        sentrequests: [],
        loading: false,
        error: null,
      }),


      getFollowers: async () => {
        try {
          set({ loading: true, error: null });
          const { followers } = await followService.fetchFollowers();
          set({followers, loading: false});
        } catch (error) {
          console.error('Get followers error:', error);
          toast.error('Failed to get followers list. Try again later');
          set({loading: false})
        } 
      },

      getFollowings: async () => {
        try {
          set({ loading: true, error: null });
          const { followings } = await followService.fetchFollowings();
          set({followings, loading: false});
        } catch (error) {
          console.error('Get followers error:', error);
          toast.error('Failed to get followers list. Try again later');
          set({loading: false})
        } 
      },

      getSentFollowRequests: async() => {
        try {
          set({ loading: true, error: null });
          const { requests } = await followService.fetchSentFollowRequests();
          set({ sentrequests: requests, loading: false });
        } catch (error) {
          console.error('Get sent requests error:', error);
          toast.error('Failed to get sent requests list. Try again later');
          set({ loading: false });
        } 
      },

      getFollowRequests: async () => {
        try {
          set({ loading: true, error: null });
          const { requests } = await followService.fetchFollowRequests();
          set({requests, loading: false});
        } catch (error) {
          console.error('Get followers error:', error);
          toast.error('Failed to get followers list. Try again later');
          set({loading: false})
        } 
      },

      sendFollowRequest: async (to) => {
        try {
          set({ loading: true, error: null });
          await followService.sendFollowRequest(to);
          toast.success('Request sent!');
          await get().getSentFollowRequests();
        } catch (error) {
          console.error('Send follow request error:', error);
          toast.error('Failed to send request. Try again later!')
        } finally {
          set({ loading: false });
        }
      },

      acceptFollowRequest: async (requestId) => {
        try {
          set({ loading: true, error: null });
          await followService.acceptFollowRequest(requestId);
          toast.success('Request accepted!');
          await Promise.all([get().getFollowers(), get().getFollowRequests()]);
        } catch (error) {
          console.error('Accept follow request error:', error);
          toast.error('Failed to accept request. Try again later!')
        } finally {
          set({ loading: false });
        }
      },

      declineFollowRequest: async (requestId) => {
        try {
          set({ loading: true, error: null });
          await followService.declineFollowRequest(requestId);
          toast.success('Request declined!');
          await get().getFollowRequests();
        } catch (error) {
          console.error('Decline follow request error:', error);
          toast.error('Failed to decline request. Try again later!')
        } finally {
          set({ loading: false });
        }
      },

      cancelFollowRequest: async (toUserId) => {
        try {
          set({ loading: true, error: null });
          await followService.cancelFollowRequest(toUserId);
          toast.success('Request cancelled!');
          await get().getSentFollowRequests();
        } catch (error) {
          console.error('Cancel follow request error:', error);
          toast.error('Failed to cancel request. Try again later!')
        } finally {
          set({ loading: false });
        }
      },

      unfollow: async (followingId) => {
        try {
          set({ loading: true, error: null });
          await followService.unfollow(followingId);
          toast.success('Unfollowed success!');
          await get().getFollowings();
        } catch (error) {
          console.error('Unfollow error:', error);
          toast.error('Failed to unfollow user. Try again later!')
        } finally {
          set({ loading: false });
        }
      },

      clearFollowState: () => set({ followers: [], requests: [], loading: false, error: null }),
    }), {
      name: "follow-storage",
      partialize: (state) => ({
        followers: state.followers,
        followings: state.followings,
        sentrequests: state.sentrequests,
        requests: state.requests
      })
    }
  )
);

export default useFollowStore;
