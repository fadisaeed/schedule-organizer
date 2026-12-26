import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import WorkerList from './components/WorkerList';
import workers from './data/workers.js'
import Filters from './components/Filters.jsx'
//rendering the main app
function App() {
  const [workerList,setWorkerList]=useState(workers);
  return (
    <>
    <Header/>
    <main className="container">
    <Filters/>
    <WorkerList/>
    </main>
    <Footer/>
    </>
  )
}


export default App