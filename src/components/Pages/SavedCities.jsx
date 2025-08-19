import SearchBar from '../UI/SearchBar';
import WeatherDisplay from '../UI/WeatherDisplay'
import useWeather from '../WeatherInfo';

export default function SavedCities() {
  const { weatherData, loading, error, search, inputRef } = useWeather();
  return (
    <div className='weather'>

        <SearchBar
            inputRef={inputRef}
            search={search}
        />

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
