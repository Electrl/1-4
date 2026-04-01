import { ThemeContext } from "./UseContext";
import { useState } from "react";

function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("claro");
    const [bolean, setBolean] = useState(true)
const toggleTheme =()=>{
    setTheme((prev) => (prev === "claro"? "oscuro" : "claro"));
};
return (
    <ThemeContext.Provider value={{theme, toggleTheme, bolean, setBolean}}>
    { children }
    </ThemeContext.Provider>
)
}
export {ThemeProvider, ThemeContext};