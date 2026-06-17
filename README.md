# Weather App

A simple browser-based weather app. Enter a city name and get the current temperature and conditions, powered by the Visual Crossing Weather API.

## Features

- Search weather by city name
- Displays temperature and current conditions
- Bundled with Webpack
- Linted with ESLint

## Project Structure

```
WEATHER-APP/
├── node_modules/        # Installed dependencies (ignored by git)
├── src/
│   ├── form.js          # Builds and renders the search form
│   ├── index.js         # App entry point, wires up form submit handling
│   ├── infoUI.js        # Renders the weather result to the page
│   ├── styles.css       # App styling
│   ├── template.html    # HTML template used by Webpack
│   └── weather.js       # Fetches weather data from the API
├── .env                 # Local environment variables (ignored by git)
├── .gitignore
├── eslint.config.js     # ESLint configuration
├── package.json
├── package-lock.json
└── webpack.config.js    # Webpack build configuration
```

## Prerequisites

- [Node.js](https://nodejs.org/) and npm installed
- A free API key from [Visual Crossing Weather](https://www.visualcrossing.com/weather-api)

## Setup

1. Clone the repository and move into the project folder:
   ```
   git clone <repo-url>
   cd weather-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the project root and add your API key:
   ```
   WEATHER_API_KEY=your_api_key_here
   ```

## Usage

Start the development server:
```
npm start
```

Build for production:
```
npm run build
```

> Adjust the script names above if your `package.json` defines them differently.

## How It Works

1. `index.js` calls `createForm()` to render the search form into the page.
2. On submit, it creates a `WeatherInfo` instance for the entered city and calls `getData()`, which fetches data from the Visual Crossing API via `weather.js`.
3. The returned temperature and condition are passed to `createInfo()` in `infoUI.js`, which renders the result on the page.

## License

This project is for personal/educational use.