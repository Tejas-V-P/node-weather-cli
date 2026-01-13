const axios = require('axios');

class WeatherAPI {
  constructor() {
    this.baseURL = 'https://api.open-meteo.com/v1';
    this.geocodingURL = 'https://geocoding-api.open-meteo.com/v1';
  }

  async fetchWeather(city) {
    try {
      // First, get coordinates for the city
      const coordinates = await this.getCoordinates(city);
      
      // Then fetch weather data using coordinates
      const weatherResponse = await axios.get(`${this.baseURL}/forecast`, {
        params: {
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m',
          daily: 'temperature_2m_max,temperature_2m_min,weather_code',
          timezone: 'auto',
          forecast_days: 3
        }
      });

      return {
        city: coordinates.name,
        country: coordinates.country,
        current: weatherResponse.data.current,
        daily: weatherResponse.data.daily,
        timezone: weatherResponse.data.timezone
      };
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error(`City "${city}" not found`);
      } else if (error.code === 'ENOTFOUND') {
        throw new Error('Network error: Please check your internet connection');
      } else {
        throw new Error(`Failed to fetch weather data: ${error.message}`);
      }
    }
  }

  async getCoordinates(city) {
    try {
      const response = await axios.get(`${this.geocodingURL}/search`, {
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

      const result = response.data.results[0];
      return {
        latitude: result.latitude,
        longitude: result.longitude,
        name: result.name,
        country: result.country
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = WeatherAPI;