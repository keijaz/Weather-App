import { NavLink } from 'react-router-dom'

export default function Navbar() {

  return (
      <nav className='navbar'>
        <ul>
            <li> <NavLink to='/'>⌂</NavLink> </li>
            <li> <NavLink to='/saved'>✰</NavLink> </li>
            <li> <NavLink to='/settings'>⋮</NavLink>  </li>  

        </ul>
      </nav>
  )
}
  