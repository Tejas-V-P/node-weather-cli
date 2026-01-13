#!/usr/bin/env node

const { program } = require('commander');
const WeatherApp = require('../src/index');

program
  .name('weather')
  .description('Get weather information for any city')
  .version('1.0.0')
  .argument('<city>', 'city name to get weather for')
  .option('-d, --detailed', 'show detailed weather information')
  .action(async (city, options) => {
    try {
      const app = new WeatherApp();
      await app.getWeather(city, options);
    } catch (error) {
      console.error('Error:', error.message);
      process.exit(1);
    }
  });

program.parse();