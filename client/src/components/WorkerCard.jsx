import style from './WorkerCard.module.css'
function WorkerCard( {id,fullName,email,phoneNumber,role,hasConstarains} ) {
  return (
    <div className={style.workerCard}>
        <p>{id}</p>
        <p className={style.workerName}>{fullName}</p>
        <p>{email}</p>
        <p>{phoneNumber}</p>
        <p>{role}</p>
        <p>{hasConstarains?"yes":"no"}</p>
    </div>
  )
}

export default WorkerCard