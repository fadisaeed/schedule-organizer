import RoleFilter from './RoleFilter'
import SearchBar from './SearchBarr'
import SortSelect from './sortSelect'
import styles from './Filters.module.css'
import Button from './Button'
function Filters({searchText,onSearchChange,SelectedRole,OnSelectedRoleChange,SelectedSort,OnSelectedSortChange,ButtonFunction}) {
  return (
    <section>
        <div className={styles.arranginglayout}>
        <SearchBar searchText={searchText} onSearchChange={onSearchChange}/>
        <RoleFilter SelectedRole={SelectedRole} OnSelectedRoleChange={OnSelectedRoleChange}/>
        <SortSelect SelectedSort={SelectedSort} OnSelectedSortChange={OnSelectedSortChange}/>
        <Button text="Reset" ButtonFunction={ButtonFunction}/>
        </div>
    </section>
    
  )
}

export default Filters