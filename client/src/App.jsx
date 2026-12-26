import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Filters from './components/Filters.jsx'
import workers from './data/workers.js'
//rendering the main app
function App() {
  const [workerList,setWorkerList]=useState(workers);
  return (
    <>
    <Header/>
    <main className="container">
      <Filters/>
    </main>
    <Footer/>
    </>
  )
}


export default App