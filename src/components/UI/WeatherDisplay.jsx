import React, {useState, useEffect} from 'react'
import wind_icon from '../../assets/wind.png'
import humidity_icon from '../../assets/humidity.png'
import clear_icon from '../../assets/clear.png'
import { allIcons } from './allIcons';
import { useLocation } from 'react-router-dom';
import saveCity from '../CustomHooks/saveCity'
import Button from './Button';

export default function WeatherDisplay({name}) {
  const [weatherData, setWeatherData] = useState(null)
  const location = useLocation();
  const [loading, setLoading] = useState(false)


  useEffect(() => {
    
    async function fetchData() {
      if (!name.trim()) {
        setWeatherData(null);
        return;
      }
      setLoading(true)
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${name}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.cod !== 200) {
          setWeatherData(null);
          return;
        }
        
        setWeatherData({
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          temperature: Math.floor(data.main.temp),
          location: data.name,
          icons: allIcons[data.weather[0].icon] || clear_icon
        })
        setLoading(false)
      } catch (error) {
        setWeatherData(null);
      }
    }

    fetchData()

  }, [name])
  
  if (loading) {return <p className='loading' >. ݁₊ ⊹ . ݁˖ . ݁Loading. ݁₊ ⊹ . ݁˖ . ݁</p>}
  if (!weatherData) return null;


  return (
    <>
      <img src={weatherData.icons} alt='' className='weather-icon'/>
      <p className='temperature'>{weatherData.temperature}˚C</p>
      <p className='location'> ݁₊ ⊹ {weatherData.location}  ݁₊ ⊹</p>
      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt='pic'/>
          <div>
            <p>{weatherData.humidity} %</p> <span>Humidity</span>
          </div>
        </div>
        <div className="col">
          <img src={wind_icon} alt='pic'/>
          <div>
            <p>{weatherData.windSpeed} km/h</p> <span>Wind Speed</span>
          </div>
        </div>
      </div>

      {location.pathname === '/' && (
        <Button
          buttonName={'Save'}
          func={() => {saveCity(name)}}
        />
      )}
    </>
  )
}