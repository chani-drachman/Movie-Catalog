import React from 'react'
import { useAuth } from '../context/auth'
import { Navigate, Outlet, useLocation } from 'react-router'

const ProtectedRoute = () => {
  const { user } = useAuth()
    const location = useLocation()

    if (!user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        )
    }

    return <Outlet />
}

export default ProtectedRoute