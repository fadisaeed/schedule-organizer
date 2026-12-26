import styles from "./Button.module.css"
function Button({text}) {
  return (
        <button className={`${styles.buttonsize} ${text==="Reset"?styles.resetButton:""}`} type="button">{text}</button>
  )
}

export default Button