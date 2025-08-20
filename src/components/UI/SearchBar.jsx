import { useRef } from 'react';
import search_icon from '../../assets/search.png'
//import { allIcons } from './allIcons';


export default function SearchBar({inputRef, icons, search}) {
  return (
      <div className='search-bar'>
        <input 
        ref={inputRef} 
        type='text' 
        placeholder='Search' 
        onKeyDown={(e) => { if (e.key === "Enter" && inputRef.current) { search(inputRef.current.value); } }}
        />

        <img 
        src={search_icon} alt='' 
        onClick={() => {if (inputRef.current) { search(inputRef.current.value) }}}
        />

        </div>
      
  )
}
