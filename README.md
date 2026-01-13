# Weather CLI App

A simple and efficient Node.js command-line application that fetches real-time weather data for any city worldwide.

## 🌟 Features

- 🌍 **Global Coverage** - Get weather data for any city worldwide
- ⚡ **Fast & Lightweight** - Quick responses with minimal dependencies
- 🔑 **No API Key Required** - Uses the free Open-Meteo API
- 🛡️ **Error Handling** - Graceful handling of network issues and invalid inputs
- 📱 **Simple Interface** - Clean command-line interface with clear output

## 📋 Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## 🚀 Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd weather-cli-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 💻 Usage

### Basic Command
```bash
node index.js "City Name"
```

### Examples
```bash
# Get weather for New York
node index.js "New York"

# Get weather for London
node index.js "London"

# Get weather for Tokyo
node index.js "Tokyo"

# Cities with spaces must be quoted
node index.js "Los Angeles"
node index.js "San Francisco"
```

### Sample Output
```
Fetching weather data for London...

🌍 Weather for London, United Kingdom
🌡️  Temperature: 15°C
💧 Humidity: 72%
💨 Wind Speed: 12 km/h
📊 Weather Code: 2
```

## 🏗️ Project Structure

```
weather-cli-app/
├── index.js           # Main CLI application
├── weatherService.js  # Weather API service
├── package.json       # Project configuration
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## 🔧 Configuration

No configuration required! The app uses the free Open-Meteo API which doesn't require an API key.

## 📊 Weather Codes

The app returns weather codes that correspond to different conditions:
- `0` - Clear sky
- `1` - Mainly clear
- `2` - Partly cloudy
- `3` - Overcast
- `45, 48` - Fog
- `51, 53, 55` - Drizzle
- `61, 63, 65` - Rain
- `71, 73, 75` - Snow
- `95` - Thunderstorm

## 🚨 Error Handling

The application handles various error scenarios:

- **Missing city argument**: Shows usage instructions
- **City not found**: Clear error message with city name
- **Network issues**: Informative network error messages
- **API failures**: Graceful degradation with error details

## 🛠️ Development

### File Structure
- **`index.js`** - Main application entry point, handles CLI arguments and output
- **`weatherService.js`** - Contains all API-related logic for fetching weather data

### Dependencies
- **`axios`** - HTTP client for making API requests to Open-Meteo

### API Used
This app uses the [Open-Meteo API](https://open-meteo.com/):
- Free to use with no API key required
- High accuracy weather data
- Global coverage
- Fast response times
- Reliable service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the package.json file for details.

## 🐛 Troubleshooting

### Common Issues

**"City not found" error**
- Check spelling of the city name
- Try using the full city name
- Some smaller cities might not be available

**Network errors**
- Check your internet connection
- The Open-Meteo API might be temporarily unavailable

**Command not working**
- Ensure you have Node.js installed (`node --version`)
- Make sure you've run `npm install`
- Use quotes around city names with spaces

## 📞 Support

If you encounter any issues or have questions, please open an issue in the repository.