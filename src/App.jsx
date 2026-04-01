
//import Padre from './Components/Padre'
//import Botones from './Components/Botones'
//import Bot from './Components/Bot'

import { useContext } from "react";
import Bot from "./Components/Bot";
import { ThemeContext } from "./context/UseContext";

function App() {
  const {bolean, setBolean, theme} = useContext(ThemeContext)
  return (
    <><h1>Hola bienvenida</h1>
    <h1>{theme} </h1>
    < Bot/> 
    </>
  )
}
export default App;

