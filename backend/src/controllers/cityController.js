// cityController.js - Alternative version
export const searchCities = async (req, res, next) => {
  try {
    const { q } = req.query

    if (!q || q.trim().length < 2) {
      return res.json([])
    }

    const url = `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=10&appid=${process.env.OPENWEATHER_API_KEY}`

    const response = await fetch(url)
    const data = await response.json()

    const cities = data.map((city) => ({
      name: city.name,
      country: city.country,
    }))

    res.json(cities)
  } catch (error) {
    next(error)
  }
}