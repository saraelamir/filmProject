import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
 import Joi from 'joi';
 import VerifyCode from './verfyCode';

export default function Register() {
let navigate=useNavigate();
let [error,setError]=useState('');
let [errorList, setErrorList] = useState([]);
let [showVerifyModal, setShowVerifyModal] = useState(false); // حالة إظهار المودال


 let [isLoading, setIsLoading] = useState(false);
let [user,setUser]=useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    country: "",
})


function getData(e){
let myUser={...user}
myUser[e.target.name]=e.target.value
setUser(myUser)
}

function validateRegisterForm() {
  const schema = Joi.object({
    firstName: Joi.string().min(2).max(30).required(),
    lastName: Joi.string().min(2).max(30).required(),
    email: Joi.string().email({ tlds: { allow: false } }).required(),
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.string()
      .valid(Joi.ref('password'))
      .required()
      .messages({
        'any.only': 'Passwords do not match'
      }),
    country: Joi.string().required()
  });

  return schema.validate(user, { abortEarly: false });
}


async function submitRegisterForm(e){
 e.preventDefault();
 setIsLoading(true);

let validationResult=validateRegisterForm();

if(validationResult.error){
  setErrorList(validationResult.error.details);
   setIsLoading(false);

}
else{
let response = await axios.post('https://graduproj.runasp.net/api/Account/register', user)
 console.log("API Response:",response.data);
   setIsLoading(false)
 alert("Registration successful! Please check your email for the verification code.");



 if(response.data.message==='success'){
  setIsLoading(false)

  // navigate('/login')
 }
 else {
    setIsLoading(false)
  setError(response.data.message)
   alert(error.response?.data?.message || "Registration failed!");


 }
}


}



  return (
    <>
<div className="w-75 mx-auto">

<h2>Register Now</h2>
{error?<div className="alert alert-danger">{error}</div>:''}
{errorList.length > 0 ?<div className="alert alert-danger">{errorList[0].message}</div> :''}

<form onSubmit={submitRegisterForm}>
<label htmlFor="firstName">firstName:</label>
<input onChange={getData} type="text" className='form-control mb-2' id='firstName' name='firstName' />

<label htmlFor="lastName">lastName:</label>
<input onChange={getData} type="text" className='form-control mb-2' id='lastName' name='lastName' />

<label htmlFor="password">password:</label>
<input onChange={getData} type="password" className='form-control mb-2' id='password' name='password' />

<label htmlFor="confirmPassword">confirmPassword:</label>
<input onChange={getData} type="password" className='form-control mb-2' id='confirmPassword' name='confirmPassword' />

<label htmlFor="email">email:</label>
<input onChange={getData} type="email" className='form-control mb-2' id='email' name='email' />


<label htmlFor="country">country:</label>
<input onChange={getData} type="text" className='form-control mb-2' id='country' name='country' />

<button className='btn btn-info' type='submit'>
  {isLoading?<i className="fa-solid fa-spinner fa-spin"></i>:'Register'}

</button>
</form>


</div>

    </>
  )
}
