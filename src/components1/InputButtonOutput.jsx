
import { useState } from "react";

function InputButtonOutput() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");

  const handleClick = () => {
    setOutput(text);
  };

  return (
    <div>
      <h2>Input → Button → Output</h2>

      <input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <button onClick={handleClick}>
        Show Output
      </button>

      <p>Output: {output}</p>
    </div>
  );
}

export default InputButtonOutput;
