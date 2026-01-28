
import { useState } from "react";

function EvenOdd() {
  const [num, setNum] = useState("");

  return (
    <div>
      <h2>Even or Odd</h2>

      <input
        type="number"
        placeholder="Enter a number"
        onChange={(e) => setNum(e.target.value)}
      />

      <p>
        {num !== "" &&
          (num % 2 === 0 ? "Even" : "Odd")}
      </p>
    </div>
  );
}

export default EvenOdd;
