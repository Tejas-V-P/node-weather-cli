const { fetchWeatherData } = require('./weatherService');

async function main() {
  const city = process.argv[2];
  
  if (!city || city.trim().length === 0) {
    console.error('Please provide a city name as an argument');
    console.log('Usage: node index.js "City Name"');
    console.log('Example: node index.js "New York"');
    process.exit(1);
  }

  try {
    console.log(`Fetching weather data for ${city}...`);
    const weatherData = await fetchWeatherData(city);
    
    console.log(`\n🌍 Weather for ${weatherData.city}, ${weatherData.country}`);
    console.log(`🌡️  Temperature: ${weatherData.temperature}°C`);
    console.log(`💧 Humidity: ${weatherData.humidity}%`);
    console.log(`💨 Wind Speed: ${weatherData.windSpeed} km/h`);
    console.log(`📊 Weather Code: ${weatherData.weatherCode}`);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();