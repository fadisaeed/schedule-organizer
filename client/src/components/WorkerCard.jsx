import style from './WorkerCard.module.css'
function WorkerCard( {id,fullName,email,phoneNumber,role,hasConstarains} ) {
  return (
    
    <div className={style.EachWorkerCard}>
      <div className={style.gaping}>
        <img
        src={`/eachWorkerPhoto/user.png`}
        className={style.WorkerPhotos}/>
        <p className={`${style.changeAcordingToConstarains} ${hasConstarains ? style.changeHasConstarainsColor : style.changeColorForHasNoConstarains}`}> {hasConstarains ? "Unavailable" : "Available"} </p>
      </div>
        <p>{id}</p>
        <p className={style.workerName}>{fullName}</p>
        <p>{email}</p>
        <p>{phoneNumber}</p>
        <p>{role}</p>
    </div>
  );
}

export default WorkerCard