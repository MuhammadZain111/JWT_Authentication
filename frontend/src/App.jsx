import React from 'react'
import './App.css'
import LoginForm from './components/LoginForm'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './components/HomePage';

function App() {
  
   return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
