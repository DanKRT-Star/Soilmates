import { create } from 'zustand'
import { toast } from 'sonner'
import api from '@/lib/axios'
import type { UserState } from '@/types/store'
import { userService } from '@/services/userService'

export const useUserStore = create<UserState>((set) => ({
  searchResults: [],
  suggestedUsers: [],
  loading: false,
  currentUser: null,

  searchUsers: async (query: string) => {
    if (!query.trim()) {
      set({ searchResults: [] })
      return
    }

    try {
      set({ loading: true })
      const response = await api.get(`/users/search?q=${encodeURIComponent(query)}`)
      set({ searchResults: response.data.users, loading: false })
    } catch (error) {
      console.error('Search users error:', error)
      toast.error('Failed to search users')
      set({ 
        loading: false 
      })
    }
  },

  getSuggestedUsers: async (limit?: number) => {
    try {
      set({ loading: true })
      const response = await userService.getSuggestedUsers(limit)
      set({ suggestedUsers: response.suggestions, loading: false })
    } catch (error) {
      console.error('Get suggested users error:', error)
      toast.error('Failed to load suggested users')
      set({ loading: false })
    }
  },

  getUserById: async (userId: string) => {
    set({ loading: true })
    try {
      const response = await userService.getUserById(userId)
      set({ currentUser: response, loading: false })
    } catch (error) {
      console.error('Get user by ID error:', error)
      toast.error('Failed to load user profile')
      set({ currentUser: null, loading: false })
    }
  },

  clearSearch: () => {
    set({ searchResults: [], currentUser: null })
  }
}))