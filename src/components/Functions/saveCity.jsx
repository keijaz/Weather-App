
export default function saveCity(city) {

  if (city && city.trim()) {
        const newCity = city.trim();
         
        // Seeing if already exists
        const savedCities = JSON.parse(localStorage.getItem('savedCities')) || [];
        
        // Avoid duplicates
        if (!savedCities.includes(newCity)) {
        // Add new city to array
        const updatedCities = [...savedCities, newCity];
        
        // Saving to local storage
        localStorage.setItem('savedCities', JSON.stringify(updatedCities));
        console.log('City saved:', newCity);
        console.log('All saved cities:', updatedCities);
        } else {
        console.log('City already saved:', newCity);
        }
    }
    return ( console.log('saveCity function running') )
    
}




