
import { useState } from "react";
import reactImg from "../assets/react.png";

function ToggleImage() {
  const [show, setShow] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Image" : "Show Image"}
      </button>

      <br /><br />

      {show && <img src={reactImg} width="200" />}
    </div>
  );
}

export default ToggleImage;
