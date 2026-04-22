import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Signup from './components/signup'
import Signup2 from './components/Signup2'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Statebasics from './components/Statebasics'
import Name from './components/Name'
import Api from './components/Api'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>welcome</h1>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/s' element={<Signup2/>}/>
        <Route path='/state' element={<Statebasics/>}/>
        <Route path='/name' element={<Name/>}/>
         <Route path='/Api' element={<Api/>}/>


      </Routes>

    </>
  )
}

export default App
