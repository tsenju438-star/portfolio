import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import './Nav.css'
const Nav = () => {
  return (
    <div>
        <nav className='navbar'>

          <section>
            <h1>Kishore</h1>
          </section>

          <section>
            <Link to={"/home"}>Home</Link>
            <Link to={"about"}>About</Link>
            {/* <Link to={"/skills"}>Skills</Link> */}
            <Link to={"/projects"}>Projects</Link>
            {/* <Link to={"/myjourney"}>MyJourney</Link>
            <Link to={"/certifications"}>Certifications</Link> */}
            <Link to={"/contact"}>Contact</Link>
          </section>
            
        </nav>
        <Outlet></Outlet>
    </div>
  )
}

export default Nav