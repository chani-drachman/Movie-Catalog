import React from 'react'
import { NavLink } from 'react-router'
import '../css/Header.css'
import { useAuth } from '../context/auth'

const Header = () => {
  const {user, logout}=useAuth()
  return (
    <header>
          <nav className="navbar">

        <NavLink to="/" end className="nav-link">
          Home Page
        </NavLink>

        {user ? (
          <>
            <NavLink to="/movies" className="nav-link">
              Movies
            </NavLink>

            <span className="user-name">
              Hello, {user.name}
            </span>

            <button onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login" className="nav-link">
            Login
          </NavLink>
        )}

      </nav>
 
    </header>
  )
}

export default Header