import Input from "./Input"
import Square from "./Square"
import { useState } from "react"

function App() {
  const [colourValue, setColourValue] = useState("");
  const [isDarkText, setIsDarkText] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div 
      className="App"
      style={{ background: isDarkMode ? "#000" : "#fff" }}
    >
      <Square colourValue={colourValue}
        isDarkText={isDarkText} 
        isDarkMode={isDarkMode}
      />

      <Input 
        colourValue={colourValue} 
        setColourValue={setColourValue} 
        isDarkText={isDarkText}
        setIsDarkText={setIsDarkText}
      />
      <button onClick={() => setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? "LightMode" : "DarkMode"}
      </button>
    </div>
  )
}

export default App
