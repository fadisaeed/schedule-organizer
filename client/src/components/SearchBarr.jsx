import styles from './Searchbar.module.css'
function SearchBar() {
  return (
   <div>
    <label className={styles.searchBarTitle}>Search Workers</label>
    <input className={styles.searchBar} type="text" placeholder="Search by worker"/>
   </div>
  )
}

export default SearchBar