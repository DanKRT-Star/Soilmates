import { create } from 'zustand'
import * as cityService from '@/services/cityService'
import type { CityState } from '@/types/store'

export const useCityStore = create<CityState>((set) => ({
  cities: [],
  loading: false,

  searchCities: async (keyword) => {
    if (!keyword) {
      set({ cities: [] })
      return
    }

    set({ loading: true })
    try {
      const data = await cityService.searchCities(keyword)
      set({ cities: data })
    } finally {
      set({ loading: false })
    }
  },

  clearCities: () => set({ cities: [] }),
}))
