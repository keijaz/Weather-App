// import React, { Children } from 'react'
// import { Link } from 'react-router-dom'
import { NavLink } from 'react-router-dom'


export default function Navbar() {

  return (
      <nav className='navbar'>
        <ul>
            {/* <li> <Link to='/'>Home</Link> </li> */}
            <li> <NavLink to='/'>⌂</NavLink> </li>
            {/* <li> <Link to='/'>★</Link> </li> */}
            {/* <li> <Link to='/saved'>Saved City</Link> </li> */}
            <li> <NavLink to='/saved'>✰</NavLink> </li>
            <li> <NavLink to='/settings'>⋮</NavLink>  </li>  

        </ul>
      </nav>
  )
}
  