import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FaSearch, FaWater } from 'react-icons/fa';
import axiosInstance from '../API/Instance';
import '../Styles/weather.css';

const apiKey = '937f8f31e8648f433a32b12d855689fb';

const Home = ({ darkMode }) => {
  const [city, setCity] = useState('London');
  const [unit, setUnit] = useState('metric');
  const [weatherData, setWeatherData] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (!city) return;
    axiosInstance
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`)
      .then((res) => {
        console.log("weather data:",res.data)
        setWeatherData(res.data);
      })
      .catch((err) => {
        console.error('API error:', err);
        setWeatherData(null);
      });
  }, [city, unit]);

  const onSubmit = (data) => {
    if (data.city.trim()) {
      setCity(data.city.trim());
      reset();
    }
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'metric' ? 'imperial' : 'metric'));
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="weather-wrapper">
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Search city"
            {...register('city')}
          />
          <button type="submit" className="search-icon">
            <FaSearch />
          </button>
        </form>

        <button onClick={toggleUnit} className="unit-toggle">
          {unit === 'metric' ? 'Switch to °F' : 'Switch to °C'}
        </button>

        {weatherData ? (
          <div className="weather-info">
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt="Weather Icon"
            />
            <h2>{Math.round(weatherData.main.temp)}°{unit === 'metric' ? 'C' : 'F'}</h2>
            <p style={{ fontSize: '16px', marginTop: '-10px' }}>{weatherData.weather[0].main}</p>
            <h4>{weatherData.name}</h4>

            <div>
              <div>
                <FaWater /> <span>{weatherData.main.humidity}%</span>
                <p>Humidity</p>
              </div>
              <div>
                🌬️ <span>{weatherData.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</span>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
        ) : (
          <p style={{ color: darkMode ? '#eee' : '#222', marginTop: '20px' }}>City not found</p>
        )}
      </div>
    </div>
  );
};

export default Home;
