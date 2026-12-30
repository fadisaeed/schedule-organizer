import style from './WorkerCard.module.css'
import Button from './Button'
function WorkerCard({id,fullName,email,phoneNumber,role,hasConstarains,toggleConstraints,onDeleteClicked,WorkerIDChanged}) {
  function deleteClicked()
  {
    onDeleteClicked(true);
    WorkerIDChanged(id);
  }
  return (
    <div className={`${style.EachWorkerCard} ${hasConstarains?style.hasConstarainsColor:style.doesnotConstarainsColor}`}>
      <div className={style.gaping}>
        <img
        src={`/eachWorkerPhoto/user.png`}
        className={style.WorkerPhotos}/>
        <Button text={hasConstarains ? "Unavailable" : "Available"} ButtonFunction={()=>toggleConstraints(id)}> {hasConstarains ? "Unavailable" : "Available"} </Button>
      </div>
        <p>{id}</p>
        <p className={style.workerName}>{fullName}</p>
        <p>{email}</p>
        <p>{phoneNumber}</p>
        <p>{role}</p>
        <Button text={"Delete"} ButtonFunction={deleteClicked}>Delete</Button>
      </div>
  );
}

export default WorkerCard