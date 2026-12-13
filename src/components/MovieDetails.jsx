import React from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import {movies} from "../data/movies"
 

const MovieDetails = () => {
  const {id}=useParams()
  const navigate=useNavigate()
  const movie=movies.find(movie=>movie.id===Number(id))
   if (!movie) {
    return <Navigate to="/404" replace />
 }

  return (
    <div>
    <h1>{movie.title}</h1>
    <h2>genre: {movie.genre}</h2>
    <p>year: {movie.year}</p>
    <button onClick={()=>{navigate('/movies')}}>back to list</button></div>
  )
}

export default MovieDetails