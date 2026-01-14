import axios from '@/lib/axios'
import type { City } from '@/types/user'

export const searchCities = async (keyword: string): Promise<City[]> => {
  if (!keyword) return []

  const res = await axios.get('/cities/search', {
    params: { q: keyword },
  })

  return res.data
}
