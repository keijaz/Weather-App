import SaveButton from '../UI/Button';
import SearchBar from '../UI/SearchBar';
import WeatherDisplay from '../UI/WeatherDisplay'
import savedWeather from '../SavedWeather';

export default function SavedCities() {
  const { weatherData, error, search, inputRef, loading } = savedWeather();
  return (
<>
 {/* <div className='saved-city'>Saved City</div> */}
    <div className='weather'>

      {/* <div className='saved-city'>Saved City</div> */}

      <SearchBar
          inputRef={inputRef}
          search={search}
      />

      {loading && <p className='loading' >. ݁₊ ⊹ . ݁˖ . ݁Loading. ݁₊ ⊹ . ݁˖ . ݁</p>}


      {weatherData && (
        <>
          <WeatherDisplay 
            temperature={weatherData.temperature}
            location={weatherData.location}
            humidity={weatherData.humidity}
            windSpeed={weatherData.windSpeed}
            icons={weatherData.icons}
          />
          
          {/* <SaveButton
          buttonName={'Save'}
          func={null}
          /> */}

        </>
      )}

      
    
    </div>

    </>

  )
}
