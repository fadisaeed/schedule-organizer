import RoleFilter from './RoleFilter'
import SearchBar from './SearchBarr'
import SortSelect from './sortSelect'
import styles from './Filters.module.css'
import Button from './Button'
function Filters({searchText,onSearchChange}) {
  return (
    <section>
        <div className={styles.arranginglayout}>
        <SearchBar searchText={searchText} onSearchChange={onSearchChange}/>
        <RoleFilter/>
        <SortSelect/>
        <Button text="Reset"/>
        </div>
    </section>
    
  )
}

export default Filters