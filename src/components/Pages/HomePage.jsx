import React, { useState } from 'react'
import SearchBar from '../UI/SearchBar'
import WeatherDisplay from '../UI/WeatherDisplay'
import useWeather from '../WeatherInfo';
import Button from '../UI/Button';

// import saveCity from '../saveCity'


export default function HomePage() {
  const { inputRef } = useWeather();
  // const [loading, setLoading] = useState(false)
  const [city, setCity] = useState();


  console.log("render", city)

  return (
    <div className='weather'>

      <SearchBar
          inputRef={inputRef}
          // search={search}
          setCity={setCity}
          
      />

      {/* {loading && <p className='loading' >. ݁₊ ⊹ . ݁˖ . ݁Loading. ݁₊ ⊹ . ݁˖ . ݁</p>} */}
      {/* {error && <p>Error: {error}</p>} */}

      {city &&
      (<>
      <WeatherDisplay 
          name={city}
          key={city}
          // weatherData={weatherData}
          // setWeatherData={setWeatherData}
          // setLoading={setLoading}
          // loading={loading}
      /> 

      {/* <Button
        buttonName={'Save'}
        func={() => {saveCity(city)}}
        /> */}

      </>)
      }

    </div>

  )
}
