import api from "@/lib/axios";
import type { PostSharesResponse } from "@/types/share";
import type { Post } from "@/types/post";

export const shareService = {
  // Share một post
  async sharePost(postId: string, content: string = ''): Promise<Post> {
    if (!postId) {
      throw new Error('Post ID is required');
    }
    if (content.length > 2000) {
      throw new Error('Content must be less than 2000 characters');
    }

    const res = await api.post(`/share/post/${postId}`, {
      content: content.trim()
    });
    return res.data;
  },

  // Share một plant
  async sharePlant(plantId: string, content: string = ''): Promise<Post> {
    if (!plantId) {
      throw new Error('Plant ID is required');
    }
    if (content.length > 2000) {
      throw new Error('Content must be less than 2000 characters');
    }

    const res = await api.post(`/share/plant/${plantId}`, {
      content: content.trim()
    });
    return res.data;
  },

  // Share một diary entry
  async shareDiary(
    plantId: string,
    diaryId: string,
    content: string = ''
  ): Promise<Post> {
    if (!plantId) {
      throw new Error('Plant ID is required');
    }
    if (!diaryId) {
      throw new Error('Diary ID is required');
    }
    if (content.length > 2000) {
      throw new Error('Content must be less than 2000 characters');
    }

    const res = await api.post(`/share/plant/${plantId}/diary/${diaryId}`, {
      content: content.trim()
    });
    return res.data;
  },

  // Lấy danh sách shares của một post
  async getPostShares(postId: string): Promise<PostSharesResponse> {
    if (!postId) {
      throw new Error('Post ID is required');
    }

    const res = await api.get(`/share/post/${postId}/shares`);
    return res.data;
  },

  // Xóa share
  async deleteShare(shareId: string): Promise<void> {
    if (!shareId) {
      throw new Error('Share ID is required');
    }

    await api.delete(`/share/${shareId}`);
  },
};