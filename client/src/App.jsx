import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import WorkerList from './components/WorkerList';
import workers from './data/workers.js'
import Filters from './components/Filters.jsx'
//rendering the main app
function App() {
  const [workerList, setWorkerList] = useState(workers);
  const [searchText,onSearchChange]=useState(""); 
  const [SelectedRole,OnSelectedRoleChange]=useState("all");
  const [SelectedSort,OnSelectedSortChange]=useState("Default Sort");
  const workersToSort=[...workerList];
  const workersSorted=workersToSort.sort((a,b)=>a.fullName.localeCompare(b.fullName));
  let fillteredArr=[...workersSorted];
  function filtering()
  {
    if(searchText!=="")
    {
      fillteredArr=fillteredArr.filter(worker=>worker.fullName.toLowerCase().trim().includes(searchText.toLowerCase().trim()));
    }
    if(SelectedRole!=="all")
    {
      fillteredArr=fillteredArr.filter(worker=>worker.role===SelectedRole);
    }
    if(SelectedSort==="Name Descending")
    {
      fillteredArr=fillteredArr.sort((a,b)=>b.fullName.localeCompare(a.fullName));
    }
    else
      if(SelectedSort==="Role")
      {
        fillteredArr=fillteredArr.sort((a,b)=>a.role.localeCompare(b.role));
      }
      else
      if(SelectedSort==="Workers with constraints")
      {
        fillteredArr=fillteredArr.sort((a,b)=>b.hasConstraints-a.hasConstraints);
      }
      else
      if(SelectedSort==="Workers without constraints")
      {
        fillteredArr=fillteredArr.sort((a,b)=>a.hasConstraints-b.hasConstraints);
      }
      return fillteredArr;
  }
  function resetAll()
  {
    onSearchChange("");
    OnSelectedRoleChange("all");
    OnSelectedSortChange("Default Sort");
  }
  return (
    <>
    <Header/>
    <main className="container">
    <Filters searchText={searchText} onSearchChange={onSearchChange} SelectedRole={SelectedRole} OnSelectedRoleChange={OnSelectedRoleChange} SelectedSort={SelectedSort} OnSelectedSortChange={OnSelectedSortChange} ButtonFunction={resetAll}/>
    <WorkerList workerArr={filtering()} WorkersListCount={workerList.length}/>
    </main>
    <Footer/>
    </>
  )
}


export default App