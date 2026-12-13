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
  const [mapCenter, setMapCenter] = useState(null);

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
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed * 3.6), // m/s to km/h
        location: data.name,
        country: data.sys.country,
        icon: 'https://openweathermap.org/img/wn/' + data.weather[0].icon + '@4x.png'
      });
      // move the map to whatever place we just got weather for
      setMapCenter({ lat: data.coord.lat, lng: data.coord.lon });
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
    <div className="page">
      <header className="top">
        <h1>Weather</h1>
        <p className="subtitle">Current conditions anywhere, plus a map of where you are.</p>
      </header>

      <form className="search" onSubmit={getWeather}>
        <input
          type="text"
          placeholder="Search a city, e.g. Toronto"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          aria-label="City"
        />
        <button type="submit" className="primary">Search</button>
      </form>
      <button type="button" className="locate" onClick={geoLocation}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
        </svg>
        Use my location
      </button>

      <section className="card weather">
        {loading && <p className="muted">Loading...</p>}
        {!loading && error && <p className="error">{error}</p>}
        {!loading && !error && !weather && (
          <p className="muted">Search for a city or use your location to see the weather.</p>
        )}
        {!loading && !error && weather && (
          <>
            <div className="weather-main">
              <div>
                <p className="place">{weather.location}{weather.country ? ', ' + weather.country : ''}</p>
                <p className="temp">{weather.temp}&deg;</p>
                <p className="description">{weather.description}</p>
              </div>
              <img src={weather.icon} alt={weather.description} />
            </div>
            <div className="details">
              <div><span>Feels like</span><strong>{weather.feelsLike}&deg;</strong></div>
              <div><span>Humidity</span><strong>{weather.humidity}%</strong></div>
              <div><span>Wind</span><strong>{weather.wind} km/h</strong></div>
            </div>
          </>
        )}
      </section>

      <section className="card map-card">
        <h2>Map</h2>
        <Map center={mapCenter} />
      </section>
    </div>
  );
}

export default App;
