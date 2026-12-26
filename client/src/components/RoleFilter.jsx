import styles from "./RoleFilter.module.css"
function RoleFilter() {
  return (
    <div>
        <label className={styles.roleTitle}>Filter By Role</label>
        <select className={styles.roles}>
            <option value="all">all roles</option>
        </select>
    </div>
  )
}

export default RoleFilter