import Navbar from './components/layout/Navbar'
import Hero from './components/layout/Hero'
import { useState } from 'react'

function App() {
  const [countselectedFile, setSelectedFile] = useState(null)

  return (
    <>
    <Navbar/>
    <Hero/>
    </>
  )
}

export default App
