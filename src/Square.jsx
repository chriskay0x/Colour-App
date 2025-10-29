
function Square ({ colourValue, isDarkText, isDarkMode }) {
    return (
        <section style={{ 
            background: colourValue, 
            color: isDarkText ? "#fff" : "#000",
            borderColor: isDarkMode ? "#fff" : "#000",
            borderStyle: "solid",
            borderWidth: "2px"
        }} className="square">
            <h2>{colourValue ? colourValue : "Empty Colour Value"}</h2>
        </section>
    )
}

export default Square