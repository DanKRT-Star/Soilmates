// Basic plant info from /v2/species-list endpoint
export interface PerenualPlant {
  id: number
  common_name: string
  scientific_name: string[]
  other_name: string[]
  family: string
  hybrid: string
  authority: string
  subspecies: string
  cultivar: string
  variety: string
  species_epithet: string
  genus: string
  default_image?: PerenualImage
}

export interface PerenualPlantDetail {
  id: number
  common_name: string
  scientific_name: string[]
  other_name: string[]
  family: string
  hybrid: boolean
  authority: string
  subspecies: string
  cultivar: string
  variety: string
  species_epithet: string
  genus: string
  
  // Additional detailed info (only in details endpoint)
  origin: string[]
  type: string
  dimensions: {
    type: string | null
    min_value: number
    max_value: number
    unit: string
  }
  cycle: string
  attracts: string[]
  propagation: string[]
  hardiness: {
    min: string
    max: string
  }
  hardiness_location: {
    full_url: string
    full_iframe: string
  }
  watering: string
  watering_general_benchmark?: {
    value: string
    unit: string
  }
  plant_anatomy?: Array<{
    part: string
    color: string[]
  }>
  sunlight: string[]
  pruning_month?: string[]
  pruning_count?: {
    amount: number
    interval: string
  }
  seeds: boolean
  maintenance: string
  care_guides?: string
  soil?: string[]
  growth_rate: string
  drought_tolerant: boolean
  salt_tolerant: boolean
  thorny: boolean
  invasive: boolean
  rare?: boolean
  tropical: boolean
  indoor: boolean
  care_level: string | null
  pest_susceptibility: string[]
  flowers: boolean
  flowering_season: string | null
  cones: boolean
  fruits: boolean
  edible_fruit: boolean
  fruiting_season?: string | null
  harvest_season: string | null
  harvest_method?: string
  leaf: boolean
  edible_leaf: boolean
  cuisine: boolean
  medicinal: boolean
  poisonous_to_humans: number
  poisonous_to_pets: number
  description: string
  default_image?: PerenualImage
  other_images?: PerenualImage[]
}
export interface PerenualImage {
  license: number
  license_name: string
  license_url: string
  original_url: string
  regular_url: string
  medium_url: string
  small_url: string
  thumbnail: string
}

export interface PerenualResponse {
  data: PerenualPlant[]
  to: number
  per_page: number
  current_page: number
  from: number
  last_page: number
  total: number
}

// Search/Filter parameters
export interface PerenualSearchParams {
  page?: number
  q?: string
  order?: 'asc' | 'desc'
  indoor?: boolean
  edible?: boolean
  poisonous?: boolean
  cycle?: 'perennial' | 'annual' | 'biennial' | 'biannual'
  watering?: 'frequent' | 'average' | 'minimum' | 'none'
  sunlight?: 'full_shade' | 'part_shade' | 'sun-part_shade' | 'full_sun'
  hardiness?: string
}

// Care Guide structures
export interface PerenualCareGuide {
  id: number
  species_id: number
  common_name: string
  scientific_name: string
  section: PerenualCareGuideSection[]
}

export interface PerenualCareGuideSection {
  id: number
  type: string
  description: string
}

export interface PerenualCareGuideResponse {
  data: PerenualCareGuide[]
  to: number
  per_page: number
  current_page: number
  from: number
  last_page: number
  total: number
}