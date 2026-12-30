import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import WorkerList from './components/WorkerList';
import workers from './data/workers.js'
import Filters from './components/Filters.jsx'
import ConfirmBox from './components/ConfirmBox.jsx';

//rendering the main app
function App() {
  const [workerList, setWorkerList] = useState(workers);
  const [searchText,onSearchChange]=useState(""); 
  const [SelectedRole,OnSelectedRoleChange]=useState("all");
  const [SelectedSort,OnSelectedSortChange]=useState("Default Sort");
  const [DeleteClicked,onDeleteClicked]=useState(false);
  const [WorkerID,WorkerIDChanged]=useState(null);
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
    function toggleConstraints(id)
    {
      setWorkerList(workerList.map(worker=>worker.id===id?{...worker, hasConstraints:!worker.hasConstraints}:worker));
    }
    function deleteWorker(id)
    {
      setWorkerList(workerList.filter(worker=>worker.id!==id));
      onDeleteClicked(false);
    }
    function NameById()
    {
      return workerList.find(worker=>worker.id===WorkerID);
    }
    function CancelButton()
    {
        onDeleteClicked(false);
    }
  return (
    <>
    <Header/>
    <main className={`container ${DeleteClicked ? "modalOpen" : ""}`}>
    <Filters searchText={searchText} onSearchChange={onSearchChange} SelectedRole={SelectedRole} OnSelectedRoleChange={OnSelectedRoleChange} SelectedSort={SelectedSort} OnSelectedSortChange={OnSelectedSortChange} ButtonFunction={resetAll}/>
    <WorkerList workerArr={filtering()} WorkersListCount={workerList.length} toggleConstraints={toggleConstraints} deleteWorker={deleteWorker} onDeleteClicked={onDeleteClicked} WorkerIDChanged={WorkerIDChanged}/>
    {DeleteClicked===true?<ConfirmBox WorkerName={NameById().fullName} deleteWorker={()=>deleteWorker(WorkerID)} CancelButton={()=>CancelButton(WorkerID)}/>:""}
    </main>
    <Footer/>
    </>
  )
}


export default App