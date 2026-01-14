export const getWeather = async (req, res) => {
  try {
    const { city } = req.params;
    
    if (!city || city.trim().length === 0) {
      return res.status(400).json({ message: "City name is required" });
    }

    const apiKey = process.env.OPENWEATHER_API_KEY;
    
    if (!apiKey) {
      console.error('OPENWEATHER_API_KEY is not configured');
      return res.status(500).json({ message: "Weather service is not configured" });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({ message: "City not found" });
      }
      throw new Error(`Weather API returned status ${response.status}`);
    }

    const data = await response.json();
    if (!data.main || !data.weather) {
      throw new Error('Invalid weather data received from API');
    }

    res.status(200).json(data);
  } catch (error) {
    console.error('Weather API error:', error);
    res.status(500).json({ message: "Lỗi lấy dữ liệu thời tiết" });
  }
};