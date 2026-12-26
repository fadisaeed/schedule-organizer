import styles from './WorkerList.module.css'
// Displays the worker list section
function WorkerList() {
    return (
    <section className={styles.WorkerListSection}>
        {/*Displays the worker list title*/}
        <h2 className={styles.workerListTitle}> worker list </h2>
    </section>
    )
}

export default WorkerList