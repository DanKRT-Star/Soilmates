import api from '@/lib/axios'
import type { PerenualResponse, PerenualPlantDetail, PerenualSearchParams, PerenualCareGuideResponse } from '@/types/plantLibrary'

export const perenualService = {
  async getPlantList(params: PerenualSearchParams = {}): Promise<PerenualResponse> {
    try {
      const response = await api.get('/plant-library/plants', { params })
      return response.data
    } catch (error) {
      console.error('Error fetching plant list:', error)
      throw error
    }
  },

  async getPlantDetail(id: number): Promise<PerenualPlantDetail> {
    try {
      const response = await api.get(`/plant-library/plants/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching plant detail:', error)
      throw error
    }
  },

  async searchPlants(query: string, page: number = 1): Promise<PerenualResponse> {
    try {
      const response = await api.get('/plant-library/plants/search', {
        params: { q: query, page }
      })
      return response.data
    } catch (error) {
      console.error('Error searching plants:', error)
      throw error
    }
  },

  async getPlantCareGuide(id: number): Promise<PerenualCareGuideResponse> {
    try {
      const response = await api.get(`/plant-library/plants/${id}/care-guide`)
      return response.data
    } catch (error) {
      console.error('Error fetching care guide:', error)
      throw error
    }
  }
}