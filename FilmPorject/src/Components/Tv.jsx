import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

export default function TvShows() {

  const [tvShows, setTvShows] = useState([])
  const [page, setPage] = useState(1)
  const navigate = useNavigate()

  async function getData(page){
    let response = await axios.get(
      `https://api.themoviedb.org/3/tv/popular?api_key=9e11837e4a01f0a4de2c903017c40f4e&page=${page}`
    )
    setTvShows(response.data.results)
  }

  useEffect(()=>{
    getData(page)
  },[page])

  return (
    <>
      <div className="row">
        {tvShows.map(show=>(
          <div className="col-md-2" key={show.id}>
            <Link to={`/tvDetails/${show.id}`}>
              <img
                className="w-100"
                src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                alt={show.name}
              />
              <h3 className="h6 py-2">{show.name}</h3>
            </Link>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center align-items-center gap-3 my-4">
        <button
          className="btn btn-outline-warning"
          onClick={()=>{
            if(page===1) navigate('/')
            else setPage(page-1)
          }}
        >
          Prev
        </button>

        <span className="fw-bold">{page}</span>

        <button
          className="btn btn-outline-warning"
          onClick={()=>setPage(page+1)}
        >
          Next
        </button>
      </div>
    </>
  )
}