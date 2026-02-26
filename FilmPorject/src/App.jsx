import React, { useEffect } from 'react'
import { useState } from 'react'
import { Routes,Route, Navigate,useNavigate } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Login from './Components/login'
import Footer from './Components/Footer'
import People from './Components/People'
import Register from './Components/register'
import Home from './Components/Home'
import Movie from './Components/movie'
import NotFound from '../../react-project/src/Components/NotFound'
import Tv from './Components/Tv'
import MovieDetails from './Components/MovieDetails'
import {jwtDecode} from 'jwt-decode'
export default function App() {

  let [userData,setUserData]=useState(null);
  let navigate=useNavigate();

function saveUserData(){
  let encodedToken = localStorage.getItem('userToken'); 
  let decodedToken = jwtDecode(encodedToken);
  setUserData(decodedToken);
  console.log(decodedToken);
}

function ProtectedRouter({ children }) {
  if (!localStorage.getItem('userToken')) {
    return <Navigate to="/login" />
  }
  else{
  return children; 

  }
}


useEffect(()=>{
  if(localStorage.getItem('userToken')){
    saveUserData();
  }
  //componnt did mount
}, []);


  function logOut(){
    localStorage.removeItem('userToken');
    setUserData(null);
    navigate('/login')
  }


  return (
<>
<Navbar logOut={logOut} userData= {userData} />
<div className="container">
<Routes>
    <Route path='/' element= {<ProtectedRouter><Home/></ProtectedRouter>} />
   <Route path='home' element= {<ProtectedRouter><Home/></ProtectedRouter>} />
  <Route path='login' element= {<Login saveUserData= {saveUserData}/>} />
  <Route path='register' element= {<Register/>}/>
  <Route path='people' element= {<ProtectedRouter><People/></ProtectedRouter>} />
  <Route path='movie' element= {<ProtectedRouter><Movie/></ProtectedRouter>} />
  <Route path='tv' element= {<ProtectedRouter><Tv/></ProtectedRouter>} />
    <Route path='movieDetails' element= {<ProtectedRouter><MovieDetails/></ProtectedRouter>} > 
        <Route path=':id' element= {<ProtectedRouter><MovieDetails/></ProtectedRouter>} /> 

    </Route>

  <Route path='*' element= {<NotFound/>} />

</Routes>
</div>


<Footer/>

</>




  )
}
