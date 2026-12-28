import styles from './WorkerList.module.css'
import WorkerCard from './WorkerCard'
// Displays the worker list section
function WorkerList({workerArr,WorkersListCount}) {
    return (
    <section className={styles.WorkerListSection}>
        {/*Displays the worker list title*/}
        <h2 className={styles.workerListTitle}> worker list </h2>
        <p className={styles.counter}>{workerArr.length + " workers out of " + WorkersListCount}</p>
        {workerArr.length===0? <p className={styles.noWorkerFouneMessage}>No workers found</p>:""}
        {workerArr.map(worker=>{
            return <WorkerCard 
            key={worker.id}
            fullName={worker.fullName}
            email={worker.email}
            phoneNumber={worker.phoneNumber}
            role={worker.role}
            hasConstarains={worker.hasConstraints}/>
        })}
    </section>
    );
}

export default WorkerList