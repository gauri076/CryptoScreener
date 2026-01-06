import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home/Home'
import Coin from './Pages/Coin/Coin'
import Footer from './Components/Navbar/Footer/Footer'


const App = () => {
  return (
    <div className='app'>
      <Navbar/>
      <Routes>
        <Route>
          <Route path='/' element={<Home/>}/>
          <Route path='/coin/:coinId' element={<Coin/>}/>
        </Route>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App