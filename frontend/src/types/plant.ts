export interface GrowDiaryEntry {
    _id: string; 
    date: string; 
    note?: string;
    photoUrl: string;
    photoId: string;
    privatized?: boolean;
    createdAt: string;
    updatedAt: string;
}

// User reference can be either ID string or populated user object
export type UserReference = string | {
    _id: string;
    username?: string;
    fullname?: string;
    avatarUrl?: string;
}

export interface Plant {
    _id: string;
    name: string;
    userId: UserReference; 
    privatized?: boolean;
    imageUrl?: string;
    imageId?: string;
    description?: string;
    growDiary?: GrowDiaryEntry[];
    createdAt: string;
    updatedAt: string;
}