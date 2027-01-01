import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import WorkerList from './components/WorkerList';
import workers from './data/workers.js'
import Filters from './components/Filters.jsx'
import ConfirmBox from './components/ConfirmBox.jsx';
import AddWorkerForm from './components/AddWorkerForm.jsx';

//rendering the main app
function App() {
  const emptyform={id:"",fullName:"",email:"",phoneNumber:"",role:"",hasConstraints:false};
  const emptyerror={id:"",fullName:"",email:"",phoneNumber:"",role:""};
  const [workerList, setWorkerList] = useState(workers);
  const [searchText,onSearchChange]=useState(""); 
  const [SelectedRole,OnSelectedRoleChange]=useState("all");
  const [SelectedSort,OnSelectedSortChange]=useState("Default Sort");
  const [DeleteClicked,onDeleteClicked]=useState(false);
  const [WorkerID,WorkerIDChanged]=useState(null);  
  const [WorkerProps,OnWorkerPropsChange]=useState(emptyform);
  const [ErrorProps,OnErrorPropsChange]=useState(emptyerror);
  const [WorkerAdd,OnWorkerAdd]=useState("");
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
    function validations()
    {
    let error=
     {
        id:"",
        fullName:"",
        email:"",
        phoneNumber:"",
        role:"",
      };
      let thereIsError=false;
      const sameID=workerList.some(worker=>worker.id===WorkerProps.id);
      if(sameID)
      {
        error.id="Worker with the same id already exist";
        thereIsError=true;
      }
      else
      if(WorkerProps.id<=0)
      {
        error.id="Worker id cant be zero or negative";
        thereIsError=true;
      }
      else
      if(String(WorkerProps.id).length!==9)
      {
        error.id="Worker id needs to have 9 digit";
        thereIsError=true;
      }
      if(WorkerProps.fullName.trim().length<2)
      {
        error.fullName="Worker name is too short";
        thereIsError=true;
      }
      if(WorkerProps.phoneNumber.length!==10)
      {
        error.phoneNumber="Invalid phone number length";
        thereIsError=true;
      }
      else
      if(!WorkerProps.phoneNumber.startsWith("05"))
      {
        error.phoneNumber="Phone number must start with 05";
        thereIsError=true;
      }
      else
      if(isNaN(WorkerProps.phoneNumber))
      {
        error.phoneNumber="Phone number must be numbers only";
        thereIsError=true;
      }
      if(WorkerProps.role.trim().length<2)
      {
        error.role="Role must not be shorter than 2 chars";
        thereIsError=true;
      }
        OnErrorPropsChange(error);
        return thereIsError;
    }
    function addWorker()
    {
      if(validations())
      {
        OnWorkerAdd("Worker was not added. Please fix the errors");
        return;
      }
      OnWorkerAdd("Worker added successfully");
      setWorkerList([...workerList,WorkerProps]);
      OnWorkerPropsChange(emptyform);
    }
  return (
    <>
    <Header/>
    <main className={`container ${DeleteClicked ? "modalOpen" : ""}`}>
    <Filters searchText={searchText} onSearchChange={onSearchChange} SelectedRole={SelectedRole} OnSelectedRoleChange={OnSelectedRoleChange} SelectedSort={SelectedSort} OnSelectedSortChange={OnSelectedSortChange} ButtonFunction={resetAll}/>
    <WorkerList workerArr={filtering()} WorkersListCount={workerList.length} toggleConstraints={toggleConstraints} deleteWorker={deleteWorker} onDeleteClicked={onDeleteClicked} WorkerIDChanged={WorkerIDChanged}/>
    {DeleteClicked===true?<ConfirmBox WorkerName={NameById().fullName} deleteWorker={()=>deleteWorker(WorkerID)} CancelButton={()=>CancelButton(WorkerID)}/>:""}
    <AddWorkerForm WorkerProps={WorkerProps} OnWorkerPropsChange={OnWorkerPropsChange} addWorker={addWorker} ErrorProps={ErrorProps} WorkerAdd={WorkerAdd}/>
    </main>
    <Footer/>
    </>
  )
}



export default App