import './css/App.css'
import { useState } from 'react'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import {Routes,Route} from 'react-router-dom'
import NavBar from './components/NavBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <NavBar/>
      <main className='main-content'>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="favorites" element={<Favorites/>}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
