import React, { useEffect, useRef, useState } from 'react'

import clear_icon from '../assets/clear.png' 
import { allIcons } from './UI/allIcons';

const savedWeather = (initialCity = "") => {

  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false)
  const [weatherData, setWeatherData] = useState(null)

  console.log(inputRef)

  useEffect(() => {
    const savedCity = localStorage.getItem('lastSearchedCity');
    if (inputRef.current.value == '') localStorage.removeItem('lastSearchedCity')
    // if (inputRef.current == "") savedCity = (null);
    if (savedCity && inputRef.current) {
    inputRef.current.value = savedCity
    search(inputRef.current.value)
    }
    
    // if (inputRef.current == '') localStorage.clear();
    
    }, []);

  const search = async (city) => {

    if (city == '') {
      setWeatherData(null)
      setLoading(false)
      if (inputRef.current == "") localStorage.removeItem('lastSearchedCity')
      return
    }

    localStorage.setItem('lastSearchedCity', city.trim());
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
  
  return { weatherData, search, inputRef, loading }
};

export default savedWeather