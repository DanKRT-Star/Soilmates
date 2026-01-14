import { perenualCache } from '../models/PlantLibrary.js'

const PERENUAL_API_KEY = process.env.PERENUAL_API_KEY;
const PERENUAL_BASE_URL = 'https://perenual.com/api';
const TTL_HOURS_DEFAULT = 1;

const buildUrl = (endpoint, params = {}) => {
  const url = new URL(`${PERENUAL_BASE_URL}${endpoint}`);
  url.searchParams.append('key', PERENUAL_API_KEY);
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.append(key, value);
    }
  });
  
  return url.toString();
};

const getCachedOrFetch = async (endpoint, params = {}, ttlHours = TTL_HOURS_DEFAULT) => {
  try {
    const cached = await perenualCache.findCache(endpoint, params);
    if (cached) {
      console.log(`Cache hit for ${endpoint}`);
      return cached.response;
    }

    console.log(`Cache miss for ${endpoint}, fetching from API`);
    const url = buildUrl(endpoint, params);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    await perenualCache.setCache(endpoint, params, data, ttlHours);
    
    return data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error.message);
    throw error;
  }
};

// Helper function to parse boolean query params
const parseBoolean = (value) => {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'boolean') return value;
  return value === 'true' || value === '1';
};

// Get plant list - V2 API
export const getPlantList = async (req, res) => {
  try {
    const { 
      page = 1, 
      q, 
      indoor, 
      edible, 
      poisonous, 
      cycle, 
      watering, 
      sunlight, 
      order 
    } = req.query;
    
    // Build params with proper type handling
    const params = {
      page: parseInt(page) || 1,
    };

    // Only add params if they have valid values
    if (q?.trim()) params.q = q.trim();
    if (order && ['asc', 'desc'].includes(order)) params.order = order;
    
    // Boolean filters - only add if explicitly set
    const indoorValue = parseBoolean(indoor);
    if (indoorValue !== undefined) params.indoor = indoorValue;
    
    const edibleValue = parseBoolean(edible);
    if (edibleValue !== undefined) params.edible = edibleValue;
    
    const poisonousValue = parseBoolean(poisonous);
    if (poisonousValue !== undefined) params.poisonous = poisonousValue;
    
    // String filters with validation
    const validCycles = ['perennial', 'annual', 'biennial', 'biannual'];
    if (cycle && validCycles.includes(cycle)) params.cycle = cycle;
    
    const validWatering = ['frequent', 'average', 'minimum', 'none'];
    if (watering && validWatering.includes(watering)) params.watering = watering;
    
    const validSunlight = ['full_shade', 'part_shade', 'sun-part_shade', 'full_sun'];
    if (sunlight && validSunlight.includes(sunlight)) params.sunlight = sunlight;

    const data = await getCachedOrFetch('/v2/species-list', params, TTL_HOURS_DEFAULT);
    
    res.status(200).json(data);
  } catch (error) {
    console.error('Get plant list error:', error);
    res.status(500).json({
      message: 'Failed to fetch plant list',
      error: error.message
    });
  }
};

export const getPlantDetail = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({ message: 'Valid plant ID is required' });
    }

    const data = await getCachedOrFetch(`/v2/species/details/${id}`, {}, TTL_HOURS_DEFAULT);
    
    res.status(200).json(data);
  } catch (error) {
    console.error('Get plant detail error:', error);
    
    if (error.message.includes('404')) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    
    res.status(500).json({
      message: 'Failed to fetch plant details',
      error: error.message
    });
  }
};

export const searchPlants = async (req, res) => {
  try {
    const { q, page = 1 } = req.query;
    
    if (!q?.trim()) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const params = { 
      q: q.trim(), 
      page: parseInt(page) || 1 
    };
    
    const data = await getCachedOrFetch('/v2/species-list', params, TTL_HOURS_DEFAULT);
    
    res.status(200).json(data);
  } catch (error) {
    console.error('Search plants error:', error);
    res.status(500).json({
      message: 'Failed to search plants',
      error: error.message
    });
  }
};

export const getPlantCareGuide = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({ message: 'Valid plant ID is required' });
    }

    const params = { species_id: parseInt(id) };
    const data = await getCachedOrFetch('/species-care-guide-list', params, TTL_HOURS_DEFAULT);
    
    res.status(200).json(data);
  } catch (error) {
    console.error('Get care guide error:', error);
    
    if (error.message.includes('404')) {
      return res.status(404).json({ message: 'Care guide not found' });
    }
    
    res.status(500).json({
      message: 'Failed to fetch care guide',
      error: error.message
    });
  }
};

// Clear cache (admin only - should add auth middleware)
export const clearCache = async (req, res) => {
  try {
    const { endpoint } = req.query;
    
    if (endpoint) {
      const result = await perenualCache.deleteMany({ endpoint });
      return res.status(200).json({ 
        message: `Cache cleared for endpoint: ${endpoint}`,
        deletedCount: result.deletedCount
      });
    }
    
    const result = await perenualCache.deleteMany({});
    res.status(200).json({ 
      message: 'All cache cleared successfully',
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Clear cache error:', error);
    res.status(500).json({
      message: 'Failed to clear cache',
      error: error.message
    });
  }
};