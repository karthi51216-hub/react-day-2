
import { useState } from "react";

function ChangeHeading() {
  const [text, setText] = useState("Hello World");

  return (
    <div>
      <h2>{text}</h2>

      <button onClick={() => setText("Welcome to React!")}>
        Change Heading
      </button>
    </div>
  );
}

export default ChangeHeading;
