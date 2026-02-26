import React, { useEffect, useState } from 'react'
import axios from 'axios'
import img from '../assets/woman-with-long-dark-hair_1308-176666.avif'
import { Link } from 'react-router-dom';
import MovieDetails from './MovieDetails';
import $ from 'jquery';

export default function Home() {

  let[trendingMovie,setTrendingMovie]=useState([]);
  let[trendingTv,setTrendingTv]=useState([]);
  let[trendingpeople,setTrendingpeople]=useState([]);


   async function getData(typeData,callback){

  let response=await axios.get(`https://api.themoviedb.org/3/${typeData}/popular?api_key=9e11837e4a01f0a4de2c903017c40f4e&language=en-US&page=1`)
  callback(response.data.results.slice(0,10));

  }

  useEffect(()=>{
    getData('movie',setTrendingMovie);
    getData('tv',setTrendingTv);
    getData('person',setTrendingpeople);

  }

  ,[])

  return (
    
    <>

   <div className="row">
        <div className="col-md-4">
      <div className="brdr mb-4 w-25"> </div>
      <h3>Trending <br />Movies <br />Watch it Now</h3>
      <p className=''>Trending movies day by day</p>
       <div className="brdr mt-4"></div>

    </div>

   {trendingMovie.map((movie,i)=>(
    <div className="col-md-2 " key={i}>
        <Link to={`/movieDetails/${movie.id}`}> 
         <img className='w-100' src={"https://image.tmdb.org/t/p/w500"+movie.poster_path} alt="" />  
      <h3 className='h6 py-2'>{movie.title}</h3>
     </Link>
  

    </div>
   ))}


   </div>


   <div className="row py-5">
        <div className="col-md-4">
      <div className="brdr mb-4 w-25"> </div>
      <h3>Trending <br />people <br />Watch it Now</h3>
      <p className=''>Trending movies day by day</p>
       <div className="brdr mt-4"></div>

    </div>

   {trendingpeople.map((person,i)=>(
    <div className="col-md-2 " key={i}>
      <Link to={'/movieDetails'}> {person.profile_path===null?<img src={img} className='w-100 imgia'/>
    :<img className='w-100' src={"https://image.tmdb.org/t/p/w500" + person.profile_path} alt="" />  } 
     <h3 className='h6 py-2'>{person.name}</h3>
    </Link>
  
    </div>
   ))}


   </div>


   <div className="row ">
        <div className="col-md-4">
      <div className="brdr mb-4 w-25"> </div>
      <h3>Trending <br />tv show <br />Watch it Now</h3>
      <p className=''>Trending movies day by day</p>
       <div className="brdr mt-4"></div>

    </div>

   {trendingTv.map((Tv,i)=>(
    <div className="col-md-2 " key={i}>
      <Link to={'/movieDetails'}>
         <img className='w-100' src={"https://image.tmdb.org/t/p/w500"+Tv.poster_path} alt="" />  
   <h3 className='h6 py-2'>{Tv.name}</h3>

      </Link>
  
    </div>
   ))}


   </div>

    </>
  )
}
