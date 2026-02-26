import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function login(props) {

let [error,setError]=useState('')
 let [isLoading, setIsLoading] = useState(false);
 let navigate=useNavigate();
 let [user,setUser]=useState({
       email:'', 
       password:'', 

})

function getData(e){
let myUser={...user}
myUser[e.target.name]=e.target.value
setUser(myUser)
}

async function submitloginForm(e){
 e.preventDefault();
  setIsLoading(true);

let response = await axios.post(`https://graduproj.runasp.net/api/Account/login`, user);
//  setIsLoading(false)

 console.log(response.data);
 try{
if( response.data.token){
  localStorage.setItem('userToken', response.data.token);
  props.saveUserData();
  navigate('/home');
}
 else {
  //  setIsLoading(false)
  setError(response.data.message)
 }

 }
 catch(err){
  // التعامل مع أخطاء الـ API (مثل باسوورد خطأ أو إيميل غير موجود)
    setError(err.response?.data?.message || "Invalid Email or Password");
 }

 finally{
   setIsLoading(false);

 }

}



  return (
    <>
<div className="w-75 mx-auto">

<h2>login Now</h2>
{error?<div className="alert alert-danger">{error}</div>:''}

<form onSubmit={submitloginForm}>

<label htmlFor="email">email:</label>
<input onChange={getData} type="email" className='form-control mb-2' id='email' name='email' />

<label htmlFor="password">password:</label>
<input onChange={getData} type="password" className='form-control mb-2' id='password' name='password' />

<button className='btn btn-info' type='submit'>
  {isLoading?<i className="fa-solid fa-spinner fa-spin"></i>:'login'}

</button>
</form>


</div>


    </>
  )
}
