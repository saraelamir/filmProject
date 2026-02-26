import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

export default function MovieDetails() {

    
  let {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)

  async function getMovieDetails() {
  let {data} =await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=9e11837e4a01f0a4de2c903017c40f4e&language=en-US`)
 console.log(data);
  setMovie(data);
  setLoading(false);
}

 useEffect(()=>{
 getMovieDetails()
 },[])




  if (loading) {
    return <h2 className="text-center py-5">Loading...</h2>
  }

return (
  <div className="container py-5">
    <div className="card bg-dark text-light shadow-lg border-0">
      <div className="row g-0">

        {/* Poster */}
        <div className="col-md-4">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            className="img-fluid rounded-start h-100"
            alt={movie.title}
          />
        </div>

        {/* Details */}
        <div className="col-md-8">
          <div className="card-body p-4">

            <h2 className="mb-2">{movie.title}</h2>
            <p className="text-muted fst-italic">{movie.tagline}</p>

            {/* Rating */}
            <div className="mb-3">
           <span className="badge bg-warning text-dark me-2">
             <i className="fas fa-star me-1"></i>
              {movie.vote_average}
                  </span>    
                  <span className="text-muted">
                {movie.vote_count} votes
              </span>
            </div>

            {/* Genres */}
            <div className="mb-3">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="badge bg-secondary me-2 mb-2"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <p className="lh-lg">{movie.overview}</p>

            {/* Info */}
            <ul className="list-unstyled mt-3 ">
              <li className="py-2"><strong>Release:</strong> {movie.release_date}</li>
              <li className="py-2"> <strong>Runtime:</strong> {movie.runtime} min</li>
             <li className="py-2"><strong>popularity:</strong> {movie.popularity} min</li>
              <li className="py-2"><strong>revenue:</strong> {movie.revenue} min</li>


            </ul>

            {/* Button */}
         <button
         className="btn btn-outline-light mt-3"
           onClick={() => window.history.back()}
             >
           <i className="fas fa-arrow-left me-2"></i> Back
           </button>
          </div>
        </div>

      </div>
    </div>
  </div>
)}