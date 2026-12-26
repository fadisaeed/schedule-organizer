import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
//rendering the main app
function App() {
  const [workerList,setWorkerList]=useState(workers);
  return (
    <>
    <Header/>
    <WorkerList/>
    <main className="container">
      <Filters/>
    </main>
    <Footer/>
    </>
  )
}


export default App