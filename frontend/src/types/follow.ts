
export interface UserInfo {
  _id: string;
  username: string;
  fullname: string;
  avatarUrl?: string;
}

export interface FollowRequest {
  _id: string;
  from: UserInfo;
  to?: UserInfo;
  createdAt?: string;
  updatedAt?: string;
}

export interface Follower {
  _id: string;
  followerId: UserInfo;
  followingId: UserInfo; 
  createdAt?: string;
  updatedAt?: string;
}

export interface FollowerRespone {
  followers: UserInfo[]
}

export interface FollowingRespone {
  followings: UserInfo[]
}

export interface RequestRespone {
  requests: {
    to: UserInfo;
    _id: string;
    from: UserInfo;
  }[]
}