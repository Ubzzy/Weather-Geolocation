# Weather and Location App

![Weather for Toronto with feels like, humidity and wind](screenshot.jpg)

A small React app that shows the weather where you are, or for any city you type in, along with a Google Map of your current location.

Live: https://ubaid-weather-location.netlify.app/

## Features

- Uses the browser's location to show your local weather as soon as the page loads
- Search any city to see its current weather
- Shows the temperature in Celsius, a short description and the weather icon
- Google Map centered on where you are

## Built with

React, OpenWeatherMap API, Google Maps (@react-google-maps/api), browser Geolocation API

## Running it locally

```
git clone https://github.com/Ubzzy/Weather-Geolocation.git
cd Weather-Geolocation
npm install
```

Add a `.env` file in the project folder with your own keys:

```
MAP_API=your_google_maps_key
WEATHER_API=your_openweathermap_key
```

Then run `npm start` and open http://localhost:3000. Run `npm test` for the tests.
