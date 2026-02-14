import React from 'react'
import { useState } from 'react'
function Register() {
  const [formData,setFormData]=useState({
    first_name:"",
    last_name:"",
    birthday :"",
    email:"",
    password:""
  })
  const handleChange = (e)=>{}
  return (
    <div>
      <h2>Register</h2>
       <input 
       name='first_name'
       placeholder='First name'
       value={FormData.first_name} 
       onChange={handleChange}
       />
       <br />
       <input 
       name='last_name'
       placeholder='Last name'
       value={FormData.last_name}
       onChange={handleChange}
        />
        <br />
        <input
        type='date'
        name='birthday'
        placeholder='birthday'
        value={FormData.birthday}
        onChange={handleChange}
        />
        <br />
         <input
        name='email'
        placeholder='email'
        value={FormData.email}
        onChange={handleChange}
        />
        <br />
         <input
        name='password'
        placeholder='password'
        value={FormData.password}
        onChange={handleChange}
        />


    </div>
  )
}

export default Register
