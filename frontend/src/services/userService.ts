import api from "@/lib/axios";
import type { User } from "@/types/user";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];

const validateAvatar = (file: File) => {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Only JPEG, PNG, and WebP images are allowed');
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Avatar size must be less than 5MB');
  }
};

export interface SuggestedUser extends User {
  suggestionReason: string;
}

export interface SuggestedUsersResponse {
  suggestions: SuggestedUser[];
  total: number;
}

export const userService = {
  async getMe(): Promise<User> {
    const res = await api.get("/users/me");
    return res.data;
  },

  async updateMe(data: {
    fullname?: string;
    bio?: string;
    phone?: string;
    avatar?: File;
    location?: string
  }): Promise<User> {
    if (data.fullname && data.fullname.trim().length === 0) {
      throw new Error('Full name cannot be empty');
    }
    if (data.bio && data.bio.length > 500) {
      throw new Error('Bio must be less than 500 characters');
    }
    if (data.avatar) {
      validateAvatar(data.avatar);
    }
    const formData = new FormData();
    if (data.fullname !== undefined) formData.append("fullname", data.fullname.trim());
    if (data.bio !== undefined) formData.append("bio", data.bio);
    if (data.phone !== undefined) formData.append("phone", data.phone);
    if (data.avatar) formData.append("avatar", data.avatar);
    if (data.location !== undefined) formData.append("location", data.location)

    const res = await api.put("/users/me", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async getUserById(id: string): Promise<User> {
    const res = await api.get(`/users/${id}`);
    return res.data;
  },

  async searchUsers(query: string): Promise<User[]> {
    const res = await api.get(`/users/search?q=${encodeURIComponent(query)}`)
    return res.data.users;
  },

  async getSuggestedUsers(limit?: number): Promise<SuggestedUsersResponse> {
    const params = limit ? `?limit=${limit}` : '';
    const res = await api.get(`/users/suggestions${params}`);
    return res.data;
  },
};