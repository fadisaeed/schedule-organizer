import Button from "./Button"
import styles from './AddWorkerForm.module.css';
function AddWorkerForm({WorkerProps,OnWorkerPropsChange,addWorker,ErrorProps,WorkerAdd}) {
    function handleSubmit(e)
    {
        e.preventDefault();
        addWorker();   
    }
  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <h1>Add Worker</h1>
        <div className={styles.fill}>
        <label>ID</label>
        <input type="number" placeholder="Enter ID" required
        value={WorkerProps.id}
        onChange={e=>OnWorkerPropsChange({...WorkerProps,id:Number(e.target.value)})}
        />
        {ErrorProps.id !== ""?<p>{ErrorProps.id}</p>:""}
        </div>
        <div className={styles.fill}>
        <label>Name</label>
        <input type="text" placeholder="Enter full name" required
        value={WorkerProps.fullName}
        onChange={e=>OnWorkerPropsChange({...WorkerProps,fullName:e.target.value})}/>
        {ErrorProps.fullName !== ""?<p>{ErrorProps.fullName}</p>:""}
        </div>
        <div className={styles.fill}>
        <label>Email</label>
        <input type="email" placeholder="example@email.com" required
        value={WorkerProps.email}
        onChange={e=>OnWorkerPropsChange({...WorkerProps,email:e.target.value})}/>
        {ErrorProps.email !== ""?<p>{ErrorProps.email}</p>:""}
        </div>
        <div className={styles.fill}>
        <label>Phone Number</label>
        <input type="tel" placeholder="05X-  XXXXXXX" required
        value={WorkerProps.phoneNumber}
        onChange={e=>OnWorkerPropsChange({...WorkerProps,phoneNumber:e.target.value})}/>
        {ErrorProps.phoneNumber !== ""?<p>{ErrorProps.phoneNumber}</p>:""}
        </div>
        <div className={styles.fill}>
        <label>Role</label>
        <input type="text" placeholder="Enter a role" required
        value={WorkerProps.role}
        onChange={e=>OnWorkerPropsChange({...WorkerProps,role:e.target.value})}/>
        {ErrorProps.role !== ""?<p>{ErrorProps.role}</p>:""}
        </div>
        <div className={styles.fill}>
        <label>Availability</label>
        <select
        value={WorkerProps.hasConstraints}
        onChange={e=>OnWorkerPropsChange({...WorkerProps,hasConstraints:e.target.value==="false"?false:true})}>
            <option value="false">Available</option>
            <option value="true">Unvailable</option>
        </select>
        </div>
        <Button text={"Add Worker"}/>
        {WorkerAdd!==""?<p className={WorkerAdd==="Worker added successfully"?styles.WorkerAdded:styles.WorkerNotAdded}>{WorkerAdd}</p>:""}
    </form>
  )
}

export default AddWorkerForm