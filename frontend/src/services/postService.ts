import api from "@/lib/axios";
import type { Post, PostsResponse, Comment, PostLikesResponse } from "@/types/post";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];

const validateImage = (file: File) => {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Only JPEG, PNG, and WebP images are allowed');
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Image size must be less than 10MB');
  }
};

export const postService = {
  async createPost(data: {
    content: string;
    privatized?: boolean;
    image?: File;
  }): Promise<Post> {
    if (!data.content || data.content.trim().length === 0) {
      throw new Error('Post content is required');
    }
    if (data.content.length > 2000) {
      throw new Error('Content must be less than 2000 characters');
    }
    if (data.image) {
      validateImage(data.image);
    }

    const formData = new FormData();
    formData.append("content", data.content.trim());
    if (data.privatized !== undefined) formData.append("privatized", data.privatized.toString());
    if (data.image) formData.append("image", data.image);

    const res = await api.post("/posts", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async getPosts(page: number = 1, limit: number = 20): Promise<PostsResponse> {
    const res = await api.get("/posts", {
      params: { page, limit }
    });
    return res.data;
  },

  async getUserPosts(userId: string): Promise<Post[]> {
    if (!userId) {
      throw new Error('User ID is required');
    }
    const res = await api.get(`/posts/user/${userId}`);
    return res.data;
  },

  async getPostById(id: string): Promise<Post> {
    if (!id) {
      throw new Error('Post ID is required');
    }
    const res = await api.get(`/posts/${id}`);
    return res.data;
  },

  async updatePost(
    id: string,
    data: {
      content?: string;
      privatized?: boolean;
      image?: File;
    }
  ): Promise<Post> {
    if (!id) {
      throw new Error('Post ID is required');
    }
    if (data.content && data.content.trim().length === 0) {
      throw new Error('Post content cannot be empty');
    }
    if (data.content && data.content.length > 2000) {
      throw new Error('Content must be less than 2000 characters');
    }
    if (data.image) {
      validateImage(data.image);
    }

    const formData = new FormData();
    if (data.content) formData.append("content", data.content.trim());
    if (data.privatized !== undefined) formData.append("privatized", data.privatized.toString());
    if (data.image) formData.append("image", data.image);

    const res = await api.put(`/posts/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async deletePost(id: string): Promise<void> {
    if (!id) {
      throw new Error('Post ID is required');
    }
    await api.delete(`/posts/${id}`);
  },

  async toggleLike(id: string): Promise<{ liked: boolean; likesCount: number }> {
    if (!id) {
      throw new Error('Post ID is required');
    }
    const res = await api.post(`/posts/${id}/like`);
    return res.data;
  },

  async getPostLikes(id: string): Promise<PostLikesResponse> {
    if (!id) {
      throw new Error('Post ID is required');
    }
    const res = await api.get(`/posts/${id}/likes`);
    return res.data;
  },

  async addComment(id: string, content: string): Promise<Comment> {
    if (!id) {
      throw new Error('Post ID is required');
    }
    if (!content || content.trim().length === 0) {
      throw new Error('Comment content is required');
    }
    if (content.length > 1000) {
      throw new Error('Comment must be less than 1000 characters');
    }

    const res = await api.post(`/posts/${id}/comments`, {
      content: content.trim()
    });
    return res.data;
  },

  async deleteComment(postId: string, commentId: string): Promise<void> {
    if (!postId) {
      throw new Error('Post ID is required');
    }
    if (!commentId) {
      throw new Error('Comment ID is required');
    }
    await api.delete(`/posts/${postId}/comments/${commentId}`);
  },
};