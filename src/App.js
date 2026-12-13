import './App.css';
import { useState, useEffect } from 'react';
import Map from './map'
import env from "react-dotenv";

const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function fetchWeather(query) {
    setLoading(true);
    setError('');
    try {
      const resp = await fetch(WEATHER_URL + '?' + query + '&units=metric&appid=' + env.WEATHER_API);
      const data = await resp.json();

      if (!resp.ok) {
        // OpenWeatherMap sends back a message like "city not found"
        setWeather(null);
        setError(data.message ? 'Could not get weather: ' + data.message : 'Could not get weather');
        return;
      }

      setWeather({
        description: data.weather[0].description,
        temp: Math.round(data.main.temp),
        location: data.name,
        icon: 'https://openweathermap.org/img/wn/' + data.weather[0].icon + '@2x.png'
      });
    } catch (e) {
      setWeather(null);
      setError('Could not reach the weather service. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  const getWeather = (event) => {
    event.preventDefault();
    if (!city.trim()) {
      setError('Type a city first');
      return;
    }
    fetchWeather('q=' + encodeURIComponent(city.trim()));
  }

  // get weather details based on geolocation
  function geoLocation() {
    if (!navigator.geolocation) {
      setError('Your browser does not support location. Search for a city instead.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather('lat=' + position.coords.latitude + '&lon=' + position.coords.longitude);
      },
      () => {
        setError('Location access was blocked. Search for a city instead.');
      }
    );
  }

  // only ask for location once, when the page first loads
  useEffect(() => {
    geoLocation()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <header>
        <h1 className="header">Weather</h1>
      </header>
      <form id="inputArea" onSubmit={getWeather}>
        <input type="text" placeholder="City Location" value={city} onChange={(e) => setCity(e.target.value)} />
        <button type="submit">Get Weather Info</button>
      </form>
      <div id="userWeatherArea">
        <button id="userWeather" onClick={geoLocation}>Weather For Your Location</button>
      </div>
      <main>
        <div id="weather">
          {loading && <div id="description">Loading...</div>}
          {!loading && error && <div id="description">{error}</div>}
          {!loading && !error && weather && (
            <>
              <div><img src={weather.icon} id="icon" alt={weather.description} /></div>
              <div id="description">{weather.description}</div>
              <h1 id="temp">{weather.temp}&deg;</h1>
              <div id="location">{weather.location}</div>
            </>
          )}
        </div>
      </main>
      <div>
        <h1 className="header">Your Location</h1>
      </div>
      <div id="mapArea">
        <Map />
      </div>

    </>
  );
}

export default App;
