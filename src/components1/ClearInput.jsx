
import { useState } from "react";

function ClearInput() {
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

      <button onClick={() => setText("")}>
        Clear
      </button>

      <h3>Entered Value: {text}</h3>
    </div>
  );
}

export default ClearInput;
