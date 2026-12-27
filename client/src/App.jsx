import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import WorkerList from './components/WorkerList';
import workers from './data/workers.js'
import Filters from './components/Filters.jsx'
//rendering the main app
function App() {
  const [searchText,onSearchChange]=useState("");
  let fillteredArr=[...workers];
  function filtering()
  {
    if(searchText!=="")
    {
      fillteredArr=fillteredArr.filter(worker=>worker.fullName.toLowerCase().trim().includes(searchText.toLowerCase().trim()));
    }
      return fillteredArr;
  }
  return (
    <>
    <Header/>
    <main className="container">
    <Filters searchText={searchText} onSearchChange={onSearchChange}/>
    <WorkerList workerArr={filtering()}/>
    </main>
    <Footer/>
    </>
  )
}


export default App