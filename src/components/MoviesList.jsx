import React from 'react'
import { movies } from "../data/movies"
import { Link } from 'react-router'

const MoviesList = () => {
  console.log(movies)
  return (
    <div>
      <h1>
        Movies List
      </h1>
      <ul>
        {movies.map(movie => {
          return(
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>
              {movie.title}
            </Link>
          </li>)
        })}
      </ul>
    </div>
  )
}

export default MoviesList