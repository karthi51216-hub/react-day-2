
import { useState } from "react";

function DisableButton() {
  const [disabled, setDisabled] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button
        onClick={() => setDisabled(true)}
        disabled={disabled}
      >
        Click Me
      </button>

      <br /><br />

      <button onClick={() => setDisabled(false)}>
        Enable Button
      </button>
    </div>
  );
}

export default DisableButton;
