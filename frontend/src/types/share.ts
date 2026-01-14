import type { Post } from './post'
import type { Plant, GrowDiaryEntry } from './plant'

export interface SharedPost {
  _id: string
  userId: {
    _id: string
    username: string
    fullname: string
    avatarUrl?: string
  }
  content?: string
  sharedType: 'post' | 'plant' | 'diary'
  sharedPost?: Post
  sharedPlant?: Plant // Now Plant has UserReference type for userId
  sharedDiary?: {
    plantId: string
    entryId: string
    plant: Plant // Now Plant has UserReference type for userId
    entry: GrowDiaryEntry
  }
  isShared: true
  createdAt: string
  updatedAt: string
}

export interface PostSharesResponse {
  shares: SharedPost[]
  total: number
}