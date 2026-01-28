
import { useState } from "react";

function ShowInput() {
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <h2>Entered Value: {text}</h2>
    </div>
  );
}

export default ShowInput;
