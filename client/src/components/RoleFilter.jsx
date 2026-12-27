import styles from "./RoleFilter.module.css"
import workers from '../data/workers.js'
function RoleFilter({SelectedRole,OnSelectedRoleChange}) {
 const rolesArr=workers.map(worker=>worker.role);
 const DiffRolesArr = rolesArr.filter((role, index)=>rolesArr.indexOf(role) === index);
  return (
    <div>
        <label className={styles.roleTitle}>Filter By Role</label>
        <select className={styles.roles}
        value={SelectedRole}
        onChange={e=>OnSelectedRoleChange(e.target.value)}>
            <option value="all">all roles</option>
            {DiffRolesArr.map(role=>{
              return <option key={role} value={role}>{role}</option>
            })}
        </select>
    </div>
  )
}

export default RoleFilter