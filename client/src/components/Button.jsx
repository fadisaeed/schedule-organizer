import styles from "./Button.module.css"
function Button({text,ButtonFunction}) {
  function colorChoosing()
  {
      let CSSclass="";
    if(text==="Reset")
      CSSclass=styles.resetButton;
    else if(text==="Unavailable"||text==="Delete")
      CSSclass=styles.deleteAndUnavailable;
    else if(text==="Available"||text==="Add Worker")
      CSSclass=styles.available;
    return CSSclass;
  }
  function actionChoosing()
  {
    let action="";
    if(text==="Add Worker")
      action="submit";
    else
      action="button"
    return action;
  }
  return (
        <button onClick={ButtonFunction} className={`${styles.buttonsize} ${colorChoosing()}`} type={actionChoosing()}>{text}</button>
  )
}

export default Button