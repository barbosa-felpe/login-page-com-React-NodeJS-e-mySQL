
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Login from './pages/Login'
import Home from './pages/Home'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />}></Route>
          <Route path='/home' element={<Home />}></Route>
        </Routes>
      </BrowserRouter>

      
    </>
  )
}

export default App
