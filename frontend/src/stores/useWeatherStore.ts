import { create } from "zustand";
import { weatherService } from "@/services/weatherService";
import type { WeatherState } from "@/types/store";
import { toast } from "sonner";

export const useWeatherStore = create<WeatherState>((set) => ({
    weather: null,
    loading: false,

    fetchWeather: async (city) => {
        if (!city || city.trim().length === 0) {
            return;
        }

        set({ loading: true });
        try {
            const data = await weatherService.getWeather(city);
            
            // Check if API returned valid data
            if (data && data.main && data.weather) {
                set({ weather: data, loading: false });
            } else {
                throw new Error('Invalid weather data received');
            }
        } catch (error: any) {
            console.error('Fetch weather error:', error);
            const errorMessage = error.response?.data?.message 
                || error.response?.status === 404 
                ? `City "${city}" not found. Please try another city.`
                : 'Failed to get weather. Try again later!';
            
            toast.error(errorMessage);
            set({ loading: false, weather: null });
        }
    },
}));