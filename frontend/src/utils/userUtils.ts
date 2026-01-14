import type { UserReference } from '@/types/plant'

/**
 * Safely extracts user ID from UserReference which can be either:
 * - A string ID
 * - A populated user object with _id
 * 
 * @param userId - The user reference to extract ID from
 * @returns The user ID as a string, or empty string if invalid
 */
export const getUserId = (userId: UserReference): string => {
  if (typeof userId === 'string') return userId
  if (typeof userId === 'object' && userId !== null && '_id' in userId) {
    return userId._id
  }
  return ''
}

export const getUserFullname = (userId: UserReference): string => {
  if (typeof userId === 'object' && userId !== null && 'fullname' in userId) {
    return userId.fullname || ''
  }
  return ''
}

export const getUserUsername = (userId: UserReference): string => {
  if (typeof userId === 'object' && userId !== null && 'username' in userId) {
    return userId.username || ''
  }
  return ''
}