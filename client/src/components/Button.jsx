import styles from "./Button.module.css"
function Button({text,ButtonFunction}) {
  function colorChoosing()
  {
      let CSSclass="";
    if(text==="Reset")
      CSSclass=styles.resetButton;
    else if(text==="Unavailable"||text==="Delete")
      CSSclass=styles.deleteAndUnavailable;
    else if(text==="Available"||text==="Add")
      CSSclass=styles.available;
    return CSSclass;
  }
  return (
        <button onClick={ButtonFunction} className={`${styles.buttonsize} ${colorChoosing()}`} type="button">{text}</button>
  )
}

export default Button