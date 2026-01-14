import { create } from "zustand";
import { shareService } from "@/services/shareService";
import { toast } from "sonner";
import type { ShareState } from "@/types/store";
import { usePostStore } from "./usePostStore";

export const useShareStore = create<ShareState>((set, get) => ({
  postShares: {},
  sharesLoading: {},
  loading: false,
  error: null,

  sharePost: async (postId: string, content: string = '') => {
    set({ loading: true, error: null });
    try {
      await shareService.sharePost(postId, content);

      // Update the original post's shareCount in the post store
      const postStore = usePostStore.getState();
      postStore.fetchPosts(postStore.currentPage);

      set({ loading: false });
      toast.success("Post shared successfully!");
    } catch (error) {
      console.error("Share post error:", error);
      toast.error("Failed to share post. Try again later!");
      set({ loading: false, error: String(error) });
    }
  },

  sharePlant: async (plantId: string, content: string = '') => {
    set({ loading: true, error: null });
    try {
      await shareService.sharePlant(plantId, content);
      
      const postStore = usePostStore.getState();
      postStore.fetchPosts(postStore.currentPage);

      set({ loading: false });
      toast.success("Plant shared successfully!");
    } catch (error) {
      console.error("Share plant error:", error);
      toast.error("Failed to share plant. Try again later!");
      set({ loading: false, error: String(error) });
    }
  },

  shareDiary: async (plantId: string, diaryId: string, content: string = '') => {
    set({ loading: true, error: null });
    try {
      await shareService.shareDiary(plantId, diaryId, content);

      const postStore = usePostStore.getState();
      postStore.fetchPosts(postStore.currentPage);

      set({ loading: false });
      toast.success("Diary shared successfully!");
    } catch (error) {
      console.error("Share diary error:", error);
      toast.error("Failed to share diary. Try again later!");
      set({ loading: false, error: String(error) });
    }
  },

  fetchPostShares: async (postId: string) => {
    set((state) => ({
      sharesLoading: { ...state.sharesLoading, [postId]: true }
    }));

    try {
      const response = await shareService.getPostShares(postId);
      
      set((state) => ({
        postShares: { ...state.postShares, [postId]: response },
        sharesLoading: { ...state.sharesLoading, [postId]: false }
      }));
    } catch (error) {
      console.error("Fetch post shares error:", error);
      toast.error("Failed to load shares. Try again later!");
      
      set((state) => ({
        sharesLoading: { ...state.sharesLoading, [postId]: false },
        error: String(error)
      }));
    }
  },

  deleteShare: async (shareId: string, originalPostId?: string) => {
    set({ loading: true, error: null });
    try {
      await shareService.deleteShare(shareId);
      
      // Remove from post store
      const postStore = usePostStore.getState();
      await postStore.deletePost(shareId);
      
      // Refresh the original post's shares count
      if (originalPostId) {
        await get().fetchPostShares(originalPostId);
        // Also refresh posts to update shareCount
        postStore.fetchPosts(postStore.currentPage);
      }

      set({ loading: false });
      toast.success("Share deleted successfully!");
    } catch (error) {
      console.error("Delete share error:", error);
      toast.error("Failed to delete share. Try again later!");
      set({ loading: false, error: String(error) });
    }
  },

  clearError: () => set({ error: null }),
}));