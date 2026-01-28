

import { useState } from "react";

function TextColor() {
  const [color, setColor] = useState("black");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: color }}>
        This text changes color
      </h2>

      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("green")} style={{ marginLeft: "10px" }}>
        Green
      </button>
      <button onClick={() => setColor("blue")} style={{ marginLeft: "10px" }}>
        Blue
      </button>
    </div>
  );
}

export default TextColor;
