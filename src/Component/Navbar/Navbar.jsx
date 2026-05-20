import React from 'react'
import { NavLink } from 'react-router-dom';
import './Navbar.css'
const Navbar = () => {
  return (
    <div className='bg-dark'>
        <nav className="navbar navbar-expand-lg bg-secondary">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav text w-100">
        <NavLink className="nav-link text-light fw-bold me-2 fs-4" to="/home">HOME</NavLink>
        <NavLink className="nav-link text-light fw-bold me-2  fs-4" to="/about">ABOUT</NavLink>
        <NavLink className="nav-link text-light fw-bold me-2  fs-4" to="/skill">SKILL</NavLink>
        <NavLink className="nav-link text-light fw-bold me-2  fs-4" to="/portfolio">PORTFOLIO</NavLink>
        <NavLink className="nav-link text-light fw-bold me-2  fs-4" to="/contact">CONTACT</NavLink>
        <NavLink className="nav-link text-light fw-bold me-2  fs-4" to="/education">EDUCATION</NavLink>
      </div>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar;