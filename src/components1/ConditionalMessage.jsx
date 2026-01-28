
import { useState } from "react";

function ConditionalMessage() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Message" : "Show Message"}
      </button>

      {show && <h2>Hello! This message is visible 👋</h2>}
    </div>
  );
}

export default ConditionalMessage;
