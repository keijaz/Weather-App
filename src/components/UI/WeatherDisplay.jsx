import React from 'react'
//import './Weather.css'
import wind_icon from '../../assets/wind.png'
import humidity_icon from '../../assets/humidity.png'

export default function WeatherDisplay({temperature, location, humidity, windSpeed, icons}) {
  return (
    <>
    <img src={icons} alt='' className='weather-icon'/>
      <p className='temperature'>{temperature}˚C</p>
        <p className='location'> ݁₊ ⊹ {location}  ݁₊ ⊹</p>
        {/* <p className='location'>⊹₊ ⋆{location}⊹₊ ⋆</p> */}
        <div className="weather-data">
            <div className="col">
                <img src={humidity_icon} alt='pic'/>
                <div>
                    <p>{humidity} %</p> <span>Humidity</span>
                </div>
            </div>
            <div className="col">
                <img src={wind_icon} alt='pic'/>
                <div>
                    <p>{windSpeed} km/h</p> <span>Wind Speed</span>
                </div>
            </div>
        </div>
    </>
  )
}

