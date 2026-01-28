
import { useState } from "react";

function BgColorChange() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: bgColor,
        height: "100vh",
        textAlign: "center",
        paddingTop: "50px",
      }}
    >
      <h2>Background Color: {bgColor}</h2>

      <button onClick={() => setBgColor("lightblue")}>
        Blue
      </button>

      <button
        onClick={() => setBgColor("lightgreen")}
        style={{ marginLeft: "10px" }}
      >
        Green
      </button>

      <button
        onClick={() => setBgColor("lightpink")}
        style={{ marginLeft: "10px" }}
      >
        Pink
      </button>
    </div>
  );
}

export default BgColorChange;
