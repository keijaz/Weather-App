import React, { Children } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css';

export default function Navbar() {
  return (
      <nav className='navbar'>
        <ul>
            <li> <Link href='/'>Home</Link> </li>
            <li> <Link href='/saved'>Saved Cities</Link> </li>
            <li> <Link href='/settings'>Settings</Link>  </li>  
            
        </ul>
      </nav>
  )
}


