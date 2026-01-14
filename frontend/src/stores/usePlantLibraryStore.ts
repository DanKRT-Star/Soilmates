import { create } from 'zustand'
import { perenualService } from '@/services/plantLibraryService'
import type { PerenualPlant, PerenualPlantDetail, PerenualSearchParams, PerenualCareGuideResponse } from '@/types/plantLibrary'
import { toast } from 'sonner'

interface PlantLibraryState {
  plants: PerenualPlant[]
  currentPlant: PerenualPlantDetail | null
  careGuide: PerenualCareGuideResponse | null
  loading: boolean
  loadingGuide: boolean
  error: string | null
  currentPage: number
  totalPages: number
  total: number

  searchPlants: (params: PerenualSearchParams) => Promise<void>
  getPlantDetail: (id: number) => Promise<void>
  getPlantCareGuide: (id: number) => Promise<void>
  loadMorePlants: (params: PerenualSearchParams) => Promise<void>
  clearSearch: () => void
}

export const usePlantLibraryStore = create<PlantLibraryState>((set, get) => ({
  plants: [],
  currentPlant: null,
  careGuide: null,
  loading: false,
  loadingGuide: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
  total: 0,

  searchPlants: async (params) => {
    set({ loading: true, error: null })
    try {
      const response = await perenualService.getPlantList({ ...params, page: 1 })
      set({
        plants: response.data,
        currentPage: response.current_page,
        totalPages: response.last_page,
        total: response.total,
        loading: false
      })
    } catch (error) {
      console.error('Search plants error:', error)
      toast.error('Failed to search plants')
      set({ loading: false, error: 'Failed to search plants' })
    }
  },

  getPlantDetail: async (id) => {
    set({ loading: true, error: null })
    try {
      const plant = await perenualService.getPlantDetail(id)
      set({ currentPlant: plant, loading: false })
    } catch (error) {
      console.error('Get plant detail error:', error)
      toast.error('Failed to load plant details')
      set({ loading: false, error: 'Failed to load plant details' })
    }
  },

  getPlantCareGuide: async (id) => {
    set({ loadingGuide: true })
    try {
      const guide = await perenualService.getPlantCareGuide(id)
      set({ careGuide: guide, loadingGuide: false })
    } catch (error) {
      console.error('Get care guide error:', error)
      toast.error('Failed to load care guide')
      set({ loadingGuide: false, careGuide: null })
    }
  },

  loadMorePlants: async (params) => {
    const { currentPage, totalPages, plants } = get()
    if (currentPage >= totalPages) return

    set({ loading: true })
    try {
      const nextPage = currentPage + 1
      const response = await perenualService.getPlantList({ ...params, page: nextPage })
      set({
        plants: [...plants, ...response.data],
        currentPage: response.current_page,
        loading: false
      })
    } catch (error) {
      console.error('Load more plants error:', error)
      toast.error('Failed to load more plants')
      set({ loading: false })
    }
  },

  clearSearch: () => {
    set({
      plants: [],
      currentPlant: null,
      careGuide: null,
      currentPage: 1,
      totalPages: 1,
      total: 0,
      error: null
    })
  }
}))