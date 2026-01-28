import { useState } from "react";

function UppercaseInput() {
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setText(text.toUpperCase())}>
        Convert to Uppercase
      </button>

      <h3>Result: {text}</h3>
    </div>
  );
}

export default UppercaseInput;
