import styles from './Footer.module.css'
//Displays the Project footer
function Footer() {
    return (
        <footer className={styles.footer}> 
        <h3 className={styles.footerTitle}>Schedule Organizer</h3>  
        <p className={styles.footerCopyright}> ©{new Date().getFullYear()} | Developed by Razi Abu Elyounes and Fadi Saeed</p>
        </footer>
    )
}

export default Footer