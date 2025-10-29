
function Input ({ colourValue, setColourValue, isDarkText, setIsDarkText }) {
    function handleToggleText () {
        setIsDarkText(!isDarkText);
    }

    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <input 
                type="text"
                autoFocus
                placeholder="Enter Colour Value"
                required
                value={colourValue}
                onChange={(e) => setColourValue(e.target.value)}
            />

            <button onClick={handleToggleText}>Toggle Text</button>
        </form>
    )
}

export default Input