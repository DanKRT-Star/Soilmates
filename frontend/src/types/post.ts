import type { Plant } from "./plant";
import type { SharedPost } from "./share";

export interface Comment {
  _id: string;
  userId: {
    _id: string;
    username: string;
    fullname: string;
    avatarUrl?: string;
  };
  content: string;
  createdAt: string;
}

export interface Post {
  _id: string;
  userId: {
    _id: string;
    username: string;
    fullname: string;
    avatarUrl?: string;
  };
  content: string;
  imageUrl?: string;
  imageId?: string;
  likes: string[];
  comments: Comment[];
  shareCount?: number;
  privatized: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PostsResponse {
  posts: Post[];
  currentPage: number;
  totalPages: number;
  totalPosts: number;
}

export interface LikedUser {
  _id: string;
  username: string;
  fullname: string;
  avatarUrl?: string;
}

export interface PostLikesResponse {
  likesCount: number;
  users: LikedUser[];
}

export interface ShareData {
  content: string;
}

export interface ShareResponse {
  _id: string;
  userId: {
    _id: string;
    username: string;
    fullname: string;
    avatarUrl?: string;
  };
  content: string;
  isShared: boolean;
  sharedType: 'post' | 'plant' | 'diary';
  sharedPost?: Post;
  sharedPlant?: Plant;
  sharedDiary?: {
    plantId: string;
    diaryId: string;
    plant?: {
      _id: string;
      name: string;
      userId: string;
    };
    entry?: {
      _id: string;
      date: string;
      note?: string;
      photoUrl?: string;
    };
  };
  createdAt: string;
  updatedAt: string;
}

export interface PostSharesResponse {
  shareCount: number;
  shares: SharedPost[];
}