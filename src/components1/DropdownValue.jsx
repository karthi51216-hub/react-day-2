
import { useState } from "react";

function DropdownValue() {
  const [value, setValue] = useState("");

  return (
    <div>
      <h2>Select an Option</h2>

      <select onChange={(e) => setValue(e.target.value)}>
        <option value="">-- Select --</option>
        <option value="Apple">Apple</option>
        <option value="Banana">Banana</option>
        <option value="Orange">Orange</option>
      </select>

      {value && <p>Selected Value: {value}</p>}
    </div>
  );
}

export default DropdownValue;
