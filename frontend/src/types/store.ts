import type { City, User } from "./user";
import type { UserInfo } from "./follow";
import type { Plant } from "./plant";
import type { Post, PostLikesResponse } from "./post";
import type { PostSharesResponse } from "./share";
import type { WeatherData } from "./weather";
import type { PerenualPlant, PerenualPlantDetail, PerenualSearchParams } from "./plantLibrary";

export interface AuthState {
    accessToken: string | null;
    user: User | null;
    loading: boolean;
    clearState: () => void;
    signUp: (username: string, email: string, password: string, fullname: string) => Promise<void>;
    signIn: (username: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    fetchMe: () => Promise<void>;
    refresh: () => Promise<void>;
    setAccessToken: (token: string) => void;
    updateProfile: (data: {
        fullname?: string;
        bio?: string;
        phone?: string;
        avatar?: File;
        location?: string
    }) => Promise<void>;
}

export interface ThemeState {
    isDark: boolean;
    toggleTheme: () => void;
    setTheme: (dark: boolean) => void;
}

export interface FollowState {
    followers: UserInfo[];      
    followings: UserInfo[];     
    requests: {  
        to: UserInfo              
        _id: string;
        from: UserInfo;
    }[];
    sentrequests: {  
        to: UserInfo              
        _id: string;
        from: UserInfo;
    }[];
    loading: boolean;
    error?: string | null;
    reset: () => void;

    getFollowers: () => Promise<void>;
    getFollowings: () => Promise<void>;
    getFollowRequests: () => Promise<void>;
    getSentFollowRequests: () => Promise<void>;

    sendFollowRequest: (to: string) => Promise<void>;
    acceptFollowRequest: (requestId: string) => Promise<void>;
    declineFollowRequest: (requestId: string) => Promise<void>;
    cancelFollowRequest: (toUserId: string) => Promise<void>;
    unfollow: (followingId: string) => Promise<void>;

    clearFollowState?: () => void;
}

export interface SuggestedUser extends User {
  suggestionReason: string;
}

export interface UserState {
  searchResults: User[]
  suggestedUsers: SuggestedUser[]
  loading: boolean
  currentUser: User | null
  
  searchUsers: (query: string) => Promise<void>
  getUserById: (userId: string) => Promise<void>
  getSuggestedUsers: (limit?: number) => Promise<void>
  clearSearch: () => void
}

export interface PlantState {
    plants: Plant[];
    loading: boolean;
    error: string | null;
    currentPlant: Plant | null
    fetchMyPlants: () => Promise<void>;
    fetchPlantById: (id: string) => Promise<void>;
    addPlant: (data: {
        name: string;
        description?: string;
        privatized?: boolean;
        image?: File;
    }) => Promise<void>;
    updatePlant: (
        id: string,
        data: {
            name?: string;
            description?: string;
            privatized?: boolean;
            image?: File;
        }
    ) => Promise<void>;
    deletePlant: (id: string) => Promise<void>;
    addGrowDiaryEntry: (
        plantId: string,
        data: {
            date?: string;
            note?: string;
            privatized?: boolean;
            photo?: File;
        }
    ) => Promise<void>;
    updateGrowDiaryEntry: (
        plantId: string,
        entryId: string,
        data: {
            date?: string;
            note?: string;
            privatized?: boolean;
            photo?: File;
        }
    ) => Promise<void>;
    deleteGrowDiaryEntry: (plantId: string, entryId: string) => Promise<void>;
    fetchUserPlants: (userId: string) => Promise<void>
    fetchPublicPlantById: (id: string) => Promise<void>
    clearError: () => void;
}

export interface PlantLibraryState {
    plants: PerenualPlant[];
    currentPlant: PerenualPlantDetail | null;
    loading: boolean;
    error: string | null;
    currentPage: number;
    totalPages: number;
    total: number;

    searchPlants: (params: PerenualSearchParams) => Promise<void>;
    getPlantDetail: (id: number) => Promise<void>;
    loadMorePlants: (params: PerenualSearchParams) => Promise<void>;
    clearSearch: () => void;
}

export interface PostState {
    posts: Post[];
    currentPost: Post | null;
    userPosts: Post[];
    loading: boolean;
    error: string | null;
    currentPage: number;
    totalPages: number;
    totalPosts: number;

    postLikes: Record<string, PostLikesResponse>;
    likesLoading: Record<string, boolean>;

    fetchPosts: (page?: number, limit?: number) => Promise<void>;
    fetchUserPosts: (userId: string) => Promise<void>;
    fetchPostById: (id: string) => Promise<Post | null>;
    createPost: (data: {
        content: string;
        plantId?: string;
        privatized?: boolean;
        image?: File;
    }) => Promise<void>;
    updatePost: (
        id: string,
        data: {
            content?: string;
            privatized?: boolean;
            image?: File;
        }
    ) => Promise<void>;
    deletePost: (id: string) => Promise<void>;
    toggleLike: (id: string, userId: string) => Promise<void>;
    addComment: (id: string, content: string) => Promise<void>;
    deleteComment: (postId: string, commentId: string) => Promise<void>;
    fetchPostLikes: (postId: string) => Promise<void>;
    clearError: () => void;
}

export interface ShareState {
    postShares: Record<string, PostSharesResponse>;
    sharesLoading: Record<string, boolean>;
    loading: boolean;
    error: string | null;
    
    sharePost: (postId: string, content?: string) => Promise<void>;
    sharePlant: (plantId: string, content?: string) => Promise<void>;
    shareDiary: (plantId: string, diaryId: string, content?: string) => Promise<void>;
    fetchPostShares: (postId: string) => Promise<void>;
    deleteShare: (shareId: string, originalPostId?: string) => Promise<void>;
    clearError: () => void;
}

export interface WeatherState {
    weather: WeatherData | null;
    loading: boolean;
    fetchWeather: (city: string) => Promise<void>;
}

export interface CityState {
  cities: City[]
  loading: boolean
  searchCities: (keyword: string) => Promise<void>
  clearCities: () => void
}