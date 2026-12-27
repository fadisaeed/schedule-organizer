import style from './WorkerCard.module.css'
function WorkerCard( {id,fullName,email,phoneNumber,role,hasConstarains} ) {
  return (
    <div className={style.EachWorkerCard}>
      <img
        src={`/eachWorkerPhoto/userIcon.jpg`}
        className={style.WorkerPhotos}/>
        <p>{id}</p>
        <p className={style.workerName}>{fullName}</p>
        <p>{email}</p>
        <p>{phoneNumber}</p>
        <p>{role}</p>
        <p className={`${style.changeAcordingToConstarains} ${hasConstarains ? style.changeHasConstarainsColor : style.changeColorForHasNoConstarains}`}> {hasConstarains ? "has constarains" : "doesn't have constarains"} </p>
    </div>
  );
}

export default WorkerCard