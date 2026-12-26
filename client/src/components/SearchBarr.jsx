import styles from './Searchbar.module.css'
function SearchBar() {
  return (
   <div>
    <h4 className={styles.searchBarTitle}>Search Workers</h4>
    <input className={styles.searchBar} type="text" placeholder="Search by worker"/>
   </div>
  )
}

export default SearchBar