
import { useState } from "react";

function UserLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submittedUser, setSubmittedUser] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedUser(username);
  };

  return (
    <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
      <h2>User Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <button type="submit" style={{ width: "100%", padding: "8px" }}>
          Login
        </button>
      </form>

      {submittedUser && (
        <h3 style={{ marginTop: "20px" }}>
          Welcome, {submittedUser} 👋
        </h3>
      )}
    </div>
  );
}

export default UserLogin;
