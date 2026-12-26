import styles from "./RoleFilter.module.css"
function RoleFilter() {
  return (
    <div>
        <h4 className={styles.roleTitle}>Filter By Role</h4>
        <select className={styles.roles}>
            <option value="all">all roles</option>
        </select>
    </div>
  )
}

export default RoleFilter