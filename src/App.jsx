import React, { useState } from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'

import Contact from './Components/Contact'

function App() {

  
  return (
  <div style={{ backgroundColor: "crimson", minHeight: "100vh" }}>
<BrowserRouter>
<Navbar></Navbar>
<Routes>

  <Route path='/' style={{color:"white"}} element={<Home/>}/>
   <Route path='/about' element={<About/>}/>
    <Route path='/contact' element={<Contact/>}/>
</Routes>
</BrowserRouter>
    </div>
  )
}

export default App