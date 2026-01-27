import React, { useState, useRef, useEffect } from 'react'
import SearchBar from '../UI/SearchBar'
import WeatherDisplay from '../UI/WeatherDisplay'

export default function HomePage() {
  const [city, setCity] = useState();
  const inputRef = useRef(null);

  useEffect(() => { 
    if (inputRef.current) inputRef.current.focus(); 
  }, []);

  // console.log("render", city)

  return (
    <div className='weather'>

      <SearchBar
          inputRef={inputRef}
          setCity={setCity}
          
      />

      {city &&
      (<WeatherDisplay 
          name={city}
          key={city}
      /> )}

    </div>

  )
}
