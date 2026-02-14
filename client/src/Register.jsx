import React, { useState } from 'react';
import axios from "axios"

function Register() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    birthday: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch ("http://localhost:5000/api/register",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(formData)
    })
    const data = await res.json();
    alert(data.message);

    setFormData({
    first_name: "",
    last_name: "",
    username: "",
    password: ""
    });

  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h2>Register</h2>

        <input 
          name="first_name"
          placeholder="First name"
          value={formData.first_name} 
          onChange={handleChange}
        />
        <br />

        <input 
          name="last_name"
          placeholder="Last name"
          value={formData.last_name}
          onChange={handleChange}
        />
        <br />

        <input
          type="date"
          name="birthday"
          value={formData.birthday}
          onChange={handleChange}
        />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Register</button>
      </div>
    </form>
  );
}

export default Register;
