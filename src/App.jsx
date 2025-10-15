import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import Count from './Count'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <Count/>
     
      
    </>
  )
}

export default App
