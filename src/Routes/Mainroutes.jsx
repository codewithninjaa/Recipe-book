import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from '../Pages/Home.jsx'
import Recipes from '../Pages/Recipes'
import About from '../Pages/About.jsx'
import Create from '../Pages/Create.jsx'

const Mainroutes = () => {
  return <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/recipes" element={<Recipes/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/create" element={<Create/>}></Route>

  </Routes>
}

export default Mainroutes
