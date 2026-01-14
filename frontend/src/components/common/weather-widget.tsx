import * as React from "react"
import { 
  CloudSun, MapPin, Sun, Cloud, 
  CloudRain, CloudLightning, Snowflake, CloudFog,
  Droplets
} from "lucide-react"
import { useWeatherStore } from "@/stores/useWeatherStore"
import { useAuthStore } from "@/stores/useAuthStore"
import { CityCombobox } from "./CityCombobox"

export function WeatherWidget() {
  const { weather, fetchWeather, loading } = useWeatherStore()
  const [selectedCity, setSelectedCity] = React.useState("")
  const { user } = useAuthStore()

  React.useEffect(() => {
    if (user?.location) {
      setSelectedCity(user.location)
      fetchWeather(user.location)
    }
  }, [user?.location, fetchWeather])

  const getWeatherIcon = (iconCode: string) => {
    switch (iconCode.slice(0, 2)) {
      case "01": return <Sun size={32} className="text-yellow-500" />
      case "02": return <CloudSun size={32} className="text-orange-400" />
      case "03":
      case "04": return <Cloud size={32} className="text-gray-400" />
      case "09":
      case "10": return <CloudRain size={32} className="text-blue-500" />
      case "11": return <CloudLightning size={32} className="text-purple-500" />
      case "13": return <Snowflake size={32} className="text-cyan-300" />
      case "50": return <CloudFog size={32} className="text-slate-400" />
      default: return <CloudSun size={32} className="text-primary" />
    }
  }

  const getPlantCareAdvice = () => {
    if (!weather?.main || !weather?.weather?.[0]) return null

    const temp = weather.main.temp
    const humidity = weather.main.humidity
    const condition = weather.weather[0].main.toLowerCase()

    if (condition.includes("rain")) {
      return "It's raining! Avoid overwatering and check for waterlogging in pots."
    }
    if (temp > 32) {
      return "High heat! Consider moving plants to shade and water more deeply."
    }
    if (temp < 15) {
      return "Chilly day. Keep tropical plants warm and reduce watering frequency."
    }
    if (humidity < 40) {
      return "Dry air detected. Mist your plants or use a pebble tray for humidity."
    }
    if (condition.includes("clear")) {
      return "Clear skies! Perfect for sun-loving plants to get their daily rays."
    }

    return "Conditions are stable. A great day to check soil moisture and remove yellow leaves."
  }

  const handleCityChange = (city: string) => {
    setSelectedCity(city)
    if (city) {
      const cityName = city.split(',')[0].trim()
      fetchWeather(cityName)
    }
  }

  return (
    <div className="space-y-4">
      <CityCombobox 
        value={selectedCity} 
        onChange={handleCityChange}
      />

      {loading ? (
        <div className="animate-pulse space-y-3">
          <div className="h-20 bg-sidebar-accent rounded-xl w-full"></div>
          <div className="h-16 bg-sidebar-accent rounded-xl w-full"></div>
        </div>
      ) : weather?.main && weather?.weather?.[0] ? (
        <>
          <div className="bg-[url('/WeatherWidgePC.jpg')] bg-bottom bg-cover bg-no-repeat p-3 rounded-xl border border-sidebar-border text-black">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <MapPin size={10} />
                  <span className="text-[10px] font-medium uppercase tracking-wider">{weather.name}</span>
                </div>
                <p className="text-3xl font-bold tracking-tighter">{Math.round(weather.main.temp)}°C</p>
              </div>
              <p>
                {getWeatherIcon(weather.weather[0].icon)}
              </p>
            </div>
            <p className="text-xs mt-2 first-letter:uppercase font-medium">
              {weather.weather[0].description} 
            </p>

            <p className="text-xs mt-2 first-letter:uppercase font-medium">
              Humidity: {weather.main.humidity}%
            </p>
          </div>
          <div className="bg-green-500/5 border border-green-500/10 p-3 rounded-xl">
            <h4 className="text-[10px] font-bold text-green-600 uppercase tracking-widest mb-2 flex items-center gap-1">
              <Droplets size={10} /> Plant Care Tip
            </h4>
            <p className="text-[11px] leading-relaxed text-foreground/80 italic">
              "{getPlantCareAdvice()}"
            </p>
          </div>
        </>
      ) : (
        <div className="text-center py-8 text-muted-foreground text-sm">
          <CloudSun className="mx-auto mb-2 opacity-50" size={40} />
          <p>Select a city to view weather</p>
        </div>
      )}
    </div>
  )
}