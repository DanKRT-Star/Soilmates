import api from "@/lib/axios";
import type { WeatherData } from "@/types/weather";

export const weatherService = {
    async getWeather(city: string): Promise<WeatherData> {
        const res = await api.get(`weather/${city}`)
        return res.data;
    }
}