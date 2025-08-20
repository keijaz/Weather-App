import React, { useEffect, useRef, useState } from 'react'

import clear_icon from '../assets/clear.png' 
import { allIcons } from './UI/allIcons';

const useWeather = (initialCity = "") => {

  const inputRef = useRef(null);
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)

  const search = async (city) => {
    if (!city.trim()) return

    setLoading(true)
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
    const response = await fetch(url);
    const data = await response.json();
    const icons = allIcons[data.weather[0].icon] || clear_icon
    setLoading(false)

    setWeatherData({
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      temperature: Math.floor(data.main.temp),
      location: data.name,
      icons
    })
  }

  useEffect(() => { 
    if (inputRef.current) inputRef.current.focus(); 
  }, [])

  return { weatherData, search, inputRef, loading }
};

export default useWeather