import styles from "./Header.module.css";
import icon from "../assets/calendar-days.svg"
// Displays the project header and calendar icon
function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
      <img className={styles.calendarIcon} src={icon}/>
       <h1 className={styles.projectTitle}> Schedule Organizer </h1>
      </div>
    </header>
  )
}

export default Header