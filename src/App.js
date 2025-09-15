import React from 'react'
import Searchbar from './Components/Searchbar'
import RecipeInfo from './Pages/RecipeInfo'
import { Route, Routes } from 'react-router-dom'
import './App.css'


const App = () =>{
  return (
    <Routes>
        <Route path='/' element={<Searchbar />} />
        <Route path='/:mealid' element={<RecipeInfo />} />
    </Routes>
  )
}
export default App