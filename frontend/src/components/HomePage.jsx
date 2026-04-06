
import React from 'react'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function HomePage() {

const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
  }, []);


  
  return (
    <div>
     <h2>Welcome To Home Page</h2> 
    </div>
  )
}

export default HomePage

