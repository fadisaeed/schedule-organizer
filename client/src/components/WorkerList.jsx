import styles from './WorkerList.module.css'
import workers from '../data/workers'
import WorkerCard from './WorkerCard'
// Displays the worker list section
function WorkerList() {
    return (
    <section className={styles.WorkerListSection}>
        {/*Displays the worker list title*/}
        <h2 className={styles.workerListTitle}> worker list </h2>
        {workers.map(worker=>{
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