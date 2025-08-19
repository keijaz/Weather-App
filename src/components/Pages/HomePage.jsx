import React from 'react'
import SearchBar from '../UI/SearchBar'
import WeatherDisplay from '../UI/WeatherDisplay'
import useWeather from '../WeatherInfo';

export default function HomePage( ) {
  const { weatherData, loading, error, search, inputRef } = useWeather();
  return (
    <div className='weather'>

      <SearchBar
          inputRef={inputRef}
          search={search}
      />

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {weatherData && (
      <WeatherDisplay 
          temperature={weatherData.temperature}
          location={weatherData.location}
          humidity={weatherData.humidity}
          windSpeed={weatherData.windSpeed}
          icons = {weatherData.icons}
      />
      )}
    
    </div>

  )
}
