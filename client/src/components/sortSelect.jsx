import styles from './sortSelect.module.css'

function sortSelect() {
  return (
    <div>
        <label className={styles.sortTitle}>Sort By</label>
        <select className={styles.sorts}>
            <option value="Name">Name(A–Z)</option>
            <option value="Name Descending">Name(Z–A)</option>
            <option value="Role">Role(A–Z)</option>
            <option value="Workers with constraints">Workers with constraints first</option>
            <option value="Workers without constraints">Workers without constraints first</option>
        </select>
    </div>
  )
}

export default sortSelect