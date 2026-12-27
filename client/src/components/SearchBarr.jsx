import styles from './Searchbar.module.css'
function SearchBar({searchText,onSearchChange}) {
  return (
   <div>
    <label className={styles.searchBarTitle}>Search Workers</label>
    <input className={styles.searchBar} type="text" placeholder="Search by worker"
    value={searchText}
    onChange={e=>onSearchChange(e.target.value)}/>
   </div>
  )
}

export default SearchBar