import Button from './Button'
import style from './ConfirmBox.module.css'

function ConfirmBox({WorkerName,deleteWorker,CancelButton}) {
  return (
    <div className={style.box}>
        <h1>Delete Worker?</h1>
        <p>Are you sure you want to delete {WorkerName}</p>
        <div className={style.buttons}>
            <Button text={"Delete"} ButtonFunction={deleteWorker}>Delete</Button>
            <Button text={"Cancel"} ButtonFunction={CancelButton}>Cancel</Button>
        </div>
    </div>
  )
}

export default ConfirmBox