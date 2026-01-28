
import { useState } from "react";

function CheckboxStatus() {
  const [checked, setChecked] = useState(false);

  return (
    <div>
      <h2>Checkbox Status</h2>

      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
        />
        Accept Terms
      </label>

      <p>
        Status: {checked ? "Checked ✅" : "Not Checked ❌"}
      </p>
    </div>
  );
}

export default CheckboxStatus;
