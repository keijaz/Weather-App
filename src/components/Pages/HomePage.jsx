import React from 'react'
import SearchBar from '../UI/SearchBar'
import WeatherDisplay from '../UI/WeatherDisplay'
import useWeather from '../WeatherInfo';


export default function HomePage( ) {
  const { weatherData, search, inputRef, loading } = useWeather();

  // const [searchQyery, setSearchQuery] = useState(null)

  return (
    <div className='weather'>

      <SearchBar
          inputRef={inputRef}
          search={search}
      />

      {loading && <p className='loading' >. ݁₊ ⊹ . ݁˖ . ݁Loading. ݁₊ ⊹ . ݁˖ . ݁</p>}
      {/* {error && <p>Error: {error}</p>} */}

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
