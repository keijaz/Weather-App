import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import clear_icon from '../assets/clear.png' 
import { allIcons } from './UI/allIcons';

// const Weather = () => {
  
//     const [weatherData, setWeatherData] = useState(false)
//     const inputRef = useRef()

//     const search = async (city) => {
//         if (city.trim() === "") {return alert("Enter City Name")}
//         try {
            
//             const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
            
//             const response = await fetch(url)
//             const data = await response.json()
//             console.log(data)
            
//             const icons = allIcons[data.weather[0].icon] || clear_icon
            
//             setWeatherData({
//                 humidity: data.main.humidity,
//                 windSpeed: data.wind.speed,
//                 temperature: Math.floor(data.main.temp),
//                 location: data.name,
//                 icons
                
//             })
//         } 
//         catch (error) {
//             setWeatherData(false)
//             console.log(error)
//         }
//     }
  
//     useEffect(() => { search() }, [])
  
//     return (

//     <div className='weather'>

    
//         <SearchBar 
//             inputRef={inputRef}
//             icons= {weatherData?.icons}
//             search={search}
//         />

//         {weatherData && (
//         <WeatherDisplay 
//             temperature={weatherData.temperature}
//             location={weatherData.location}
//             humidity={weatherData.humidity}
//             windSpeed={weatherData.windSpeed}
//         />
//         )}
    
//     </div>


//   )
// }

// export default Weather

// useWeather.js (Custom Hook)

const useWeather = (initialCity = "") => {

  const inputRef = useRef(null);
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const search = async (city) => {
    if (!city.trim()) return

    setLoading(true)
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
      const response = await fetch(url);
      const data = await response.json();
      const icons = allIcons[data.weather[0].icon] || clear_icon

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icons
      })
    } 
    catch (err) {
      setError(err.message)
    } 
    finally {
      setLoading(false)
    }
  };

  useEffect(() => { 
    if (inputRef.current) inputRef.current.focus(); 
  }, [])

  return { weatherData, loading, error, search, inputRef }
};

export default useWeather