

import { useState } from "react";

function LowercaseInput() {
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

      <button onClick={() => setText(text.toLowerCase())}>
        Convert to Lowercase
      </button>

      <h3>Result: {text}</h3>
    </div>
  );
}

export default LowercaseInput;
