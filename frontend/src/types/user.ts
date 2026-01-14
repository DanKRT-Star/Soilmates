export interface User {
    _id: string;
    username: string;
    email: string;
    role: UserRole;
    fullname: string;
    avatarUrl?: string;
    bio?: string;
    phone?: string;
    location?: string;
    followersCount: number;
    followingsCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface City {
    name: string
    country: string
}

type UserRole = 'user' | 'admin';

export interface UserResponse {
    users: {
        _id: string;
        username: string;
        fullname: string;
        avatarUrl: string | undefined;
    }[];
}

