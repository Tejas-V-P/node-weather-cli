const chalk = require('chalk');

class Formatter {
  constructor() {
    // Weather code mappings for Open-Meteo API
    this.weatherCodes = {
      0: { description: 'Clear sky', icon: '☀️' },
      1: { description: 'Mainly clear', icon: '🌤️' },
      2: { description: 'Partly cloudy', icon: '⛅' },
      3: { description: 'Overcast', icon: '☁️' },
      45: { description: 'Fog', icon: '🌫️' },
      48: { description: 'Depositing rime fog', icon: '🌫️' },
      51: { description: 'Light drizzle', icon: '🌦️' },
      53: { description: 'Moderate drizzle', icon: '🌦️' },
      55: { description: 'Dense drizzle', icon: '🌧️' },
      61: { description: 'Slight rain', icon: '🌧️' },
      63: { description: 'Moderate rain', icon: '🌧️' },
      65: { description: 'Heavy rain', icon: '⛈️' },
      71: { description: 'Slight snow', icon: '🌨️' },
      73: { description: 'Moderate snow', icon: '❄️' },
      75: { description: 'Heavy snow', icon: '❄️' },
      95: { description: 'Thunderstorm', icon: '⛈️' }
    };
  }

  displayBasic(data) {
    const weather = this.weatherCodes[data.current.weather_code] || { description: 'Unknown', icon: '❓' };
    
    console.log(chalk.blue.bold(`\n🌍 Weather for ${data.city}, ${data.country}`));
    console.log(chalk.gray('─'.repeat(40)));
    
    console.log(`${weather.icon}  ${chalk.white.bold(weather.description)}`);
    console.log(`🌡️  Temperature: ${chalk.yellow.bold(data.current.temperature_2m + '°C')}`);
    console.log(`💧 Humidity: ${chalk.cyan(data.current.relative_humidity_2m + '%')}`);
    console.log(`💨 Wind: ${chalk.green(data.current.wind_speed_10m + ' km/h')}`);
    
    console.log('');
  }

  displayDetailed(data) {
    this.displayBasic(data);
    
    console.log(chalk.blue.bold('📅 3-Day Forecast'));
    console.log(chalk.gray('─'.repeat(40)));
    
    const days = ['Today', 'Tomorrow', 'Day 3'];
    
    for (let i = 0; i < 3; i++) {
      const weather = this.weatherCodes[data.daily.weather_code[i]] || { description: 'Unknown', icon: '❓' };
      const maxTemp = data.daily.temperature_2m_max[i];
      const minTemp = data.daily.temperature_2m_min[i];
      
      console.log(`${weather.icon}  ${chalk.white.bold(days[i])}: ${weather.description}`);
      console.log(`   High: ${chalk.red(maxTemp + '°C')} | Low: ${chalk.blue(minTemp + '°C')}`);
      console.log('');
    }
    
    console.log(chalk.gray(`Timezone: ${data.timezone}`));
    console.log('');
  }

  formatWindDirection(degrees) {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  }
}

module.exports = Formatter;