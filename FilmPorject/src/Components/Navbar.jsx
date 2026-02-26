import React from "react";
import {Link}from 'react-router-dom'

export default function Navbar(props) {
  return (
<nav className="navbar navbar-expand-lg bg-transparent navbar-dark ">
  <div className="container-fluid">
    <Link className="navbar-brand" to="home">Noxe</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">

        {props.userData?<>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="home">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="movie">Movies</Link>
        </li>
            <li className="nav-item">
          <Link className="nav-link" to="people">people</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" to="tv">Tv show</Link>
        </li>
        </>
       :'' }
        
      </ul>



      <ul className="navbar-nav  mb-2 mb-lg-0">

                <li className="nav-item d-flex align-items-center">
                    <i className="fa-brands fa-twitter mx-2" ></i>
                    <i className="fa-brands fa-instagram mx-2"></i>
                    <i className="fa-brands fa-youtube mx-2"></i>
                    <i className="fa-brands fa-tiktok mx-2"></i>



        </li>

      {props.userData?<li className="nav-item d-flex align-items-center">
            <span onClick={ props.logOut}  className="nav-Link">LogOut</span>
        </li>
        
         :<> <li className="nav-item">
          <Link className="nav-link" to="login">Login</Link>
        </li>
            <li className="nav-item">
          <Link className="nav-link" to="register">Register</Link>
        </li>
        </>}
       
            
      </ul>


    </div>
  </div>

</nav>    
  )
  
}
