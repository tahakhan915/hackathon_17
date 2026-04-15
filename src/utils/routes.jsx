import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LoginForm from '../screens/loginForm/loginForm'
import HomeScreen from '../screens/homeScreen/homeScreen'

const Routing = () => {
  return (
    <Routes>
        <Route path='/' element={<LoginForm/>}/>

        <Route path='/home' element={<HomeScreen/>}/>
    </Routes>
  )
}

export default Routing