import React, { useState } from 'react'
import { useAuth } from '../context/auth'
import { useLoaderData, useLocation, useNavigate } from 'react-router'

const Login = () => {
    const [name, setName]=useState('')
    const {login}=useAuth()
    const navigate=useNavigate()
    const location=useLocation()

      const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim()) return

    login(name.trim())

    const from = location.state?.from?.pathname || '/movies'

    navigate(from, { replace: true })
  }
  return (
       <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">
          התחבר
        </button>
      </form>
    </div>
  )
}

export default Login