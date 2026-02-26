import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

export default function People() {

  const [people, setPeople] = useState([])
  const [page, setPage] = useState(1)
  const navigate = useNavigate()

  async function getData(page){
    let response = await axios.get(
      `https://api.themoviedb.org/3/person/popular?api_key=9e11837e4a01f0a4de2c903017c40f4e&page=${page}`
    )
    setPeople(response.data.results)
  }

  useEffect(()=>{
    getData(page)
  },[page])

  return (
    <>
      <div className="row">
        {people.map(person=>(
          <div className="col-md-2" key={person.id}>
            <Link to={`/personDetails/${person.id}`}>
              <img
                className="w-100"
                src={`https://image.tmdb.org/t/p/w500${person.profile_path}`}
                alt={person.name}
              />
              <h3 className="h6 py-2">{person.name}</h3>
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