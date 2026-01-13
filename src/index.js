const WeatherAPI = require('./api/weather');
const Formatter = require('./utils/formatter');
const Validator = require('./utils/validator');

class WeatherApp {
  constructor() {
    this.api = new WeatherAPI();
    this.formatter = new Formatter();
    this.validator = new Validator();
  }

  async getWeather(city, options = {}) {
    try {
      // Validate input
      if (!this.validator.isValidCity(city)) {
        throw new Error('Please provide a valid city name');
      }

      // Fetch weather data
      const weatherData = await this.api.fetchWeather(city);
      
      // Format and display results
      if (options.detailed) {
        this.formatter.displayDetailed(weatherData);
      } else {
        this.formatter.displayBasic(weatherData);
      }
    } catch (error) {
      throw error;
    }
  }
}

module.exports = WeatherApp;