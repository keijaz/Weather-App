import { useRef } from 'react';
import search_icon from '../../assets/search.png'
import click from '../../assets/click.mp3'
//import { allIcons } from './allIcons';

export default function SearchBar({inputRef, setCity}) {

  const sound = () => {
    new Audio(click).play()
    }

  return (
      <div className='search-bar'>
        <input 
        ref={inputRef} 
        type='text' 
        placeholder='Search' 
        onKeyDown={(e) => {  if (e.key === "Enter" && inputRef.current) { setCity(inputRef.current.value); } }}
        />

        <img 
        src={search_icon} alt='' 
        onClick={() => { if (inputRef.current) { setCity(inputRef.current.value); sound();}}}
        />

        </div>
      
  )
}
