const axios = require('axios');

async function getCoordinates(city) {
  try {
    const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: {
        name: city,
        count: 1,
        language: 'en',
        format: 'json'
      }
    });

    if (!response.data.results || response.data.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }

    return response.data.results[0];
  } catch (error) {
    throw new Error(`Failed to get coordinates: ${error.message}`);
  }
}

async function fetchWeatherData(city) {
  try {
    // Get coordinates for the city
    const location = await getCoordinates(city);
    
    // Fetch weather data using coordinates
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: location.latitude,
        longitude: location.longitude,
        current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
        timezone: 'auto'
      }
    });

    return {
      city: location.name,
      country: location.country,
      temperature: response.data.current.temperature_2m,
      humidity: response.data.current.relative_humidity_2m,
      windSpeed: response.data.current.wind_speed_10m,
      weatherCode: response.data.current.weather_code
    };
  } catch (error) {
    throw new Error(`Failed to fetch weather data: ${error.message}`);
  }
}

module.exports = {
  fetchWeatherData
};