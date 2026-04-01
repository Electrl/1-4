import { useState } from "react"
function Bot() {
    const[prendido, setPrendido] =useState(false);
    const cambio =() =>{
        setPrendido(!prendido);
    };
  return (
    <button onClick={cambio}>
      {prendido ? "on" : "off"}
    </button>
  )
}
export default Bot