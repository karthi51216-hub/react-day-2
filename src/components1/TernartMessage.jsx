
import { useState } from "react";

function TernaryMessage() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      <h2>
        {loggedIn ? "Welcome Back 😊" : "Please Login 🔐"}
      </h2>

      <button onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default TernaryMessage;
