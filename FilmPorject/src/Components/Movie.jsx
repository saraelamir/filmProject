import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom';

export default function Movie() {

  const [trendingMovie, setTrendingMovie] = useState([])
  const [page, setPage] = useState(1)
  const navigate = useNavigate();

  async function getData(page) {
    let response = await axios.get(
      `https://api.themoviedb.org/3/movie/popular?api_key=9e11837e4a01f0a4de2c903017c40f4e&page=${page}`
    )
    setTrendingMovie(response.data.results)
  }

useEffect(() => {
  getData(page)
}, [page])

return (
    <>
      <div className="row">
        {trendingMovie.map(movie => (
          <div className="col-md-2" key={movie.id}>
            <Link to={`/movieDetails/${movie.id}`}>
              <img
                className="w-100"
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
              <h3 className="h6 py-2">{movie.title}</h3>
            </Link>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center align-items-center gap-3 my-4">
        <button
          className="btn btn-outline-warning"
          onClick={() => {
            if(page === 1){
              navigate('/')  // يرجع للصفحة الرئيسية
            } else {
              setPage(page - 1)
            }
          }}
        >
          Prev
        </button>

        <span className="fw-bold">{page}</span>

        <button
          className="btn btn-outline-warning"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </>
  )
}