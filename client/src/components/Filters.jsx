import RoleFilter from './RoleFilter'
import SearchBar from './SearchBarr'
import SortSelect from './sortSelect'
import styles from './Filters.module.css'
import Button from './Button'
function Filters() {
  return (
    <section>
      <h2>Search And Filters</h2>
        <div className={styles.arranginglayout}>
        <SearchBar/>
        <RoleFilter/>
        <SortSelect/>
        <Button text="Reset"/>
        </div>
    </section>
    
  )
}

export default Filters