import styles from "./Button.module.css"
function Button({text,ButtonFunction}) {
  return (
        <button onClick={ButtonFunction} className={`${styles.buttonsize} ${text==="Reset"?styles.resetButton:""}`} type="button">{text}</button>
  )
}

export default Button