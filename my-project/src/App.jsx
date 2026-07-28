import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { AddProduct } from './pages/AddProduct'
import { HomePage } from './pages/Homepage'

function App() {
  return (
    <div className="App">
      <AddProduct/>
      <HomePage/>
      </div>
  )
}

export default App
