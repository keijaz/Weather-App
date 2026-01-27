import { useEffect, useState } from 'react';
import WeatherDisplay from '../UI/WeatherDisplay'
import Button from '../UI/Button';

export default function SavedCities() {

  const [cities, setCities] = useState([])

  useEffect(()=> {
    const savedCities = JSON.parse(localStorage.getItem('savedCities')) || []
    setCities(savedCities)
  }, [])

  function removeCity(city) {
    const cityToRemove = city.trim()
    const savedCities = JSON.parse(localStorage.getItem('savedCities')) || []
    const updatedCities = savedCities.filter(
      city => city.toLowerCase() !== cityToRemove.toLowerCase() 
    )
      
    localStorage.setItem('savedCities', JSON.stringify(updatedCities))
    window.location.reload()

  }

  if (cities.length === 0) {return <div className='saved-city'>No Saved Cities</div>}

  return (
    <>
      <div className='saved-city'>. ݁₊ ⊹ . ݁ Saved Cities ⟡ ݁ . ⊹ ₊ ݁</div>

      {cities?.map((city)=> (
        <div className='weather'>
          <WeatherDisplay name={city} />
          <Button
              buttonName={'Remove'}
              func={() => {removeCity(city)}}
              />
        </div>
      ))
      }
    </>
  )
}
