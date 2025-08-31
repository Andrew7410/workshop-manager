import React from "react";

function Login({ setUser }) {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const users = {
    Chris: { role: "admin", password: "admin123" },
    Andrew: { role: "staff", password: "andrew123" },
    Shea: { role: "staff", password: "shea123" },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!users[username]) return alert("User not found");
    if (users[username].password !== password) return alert("Incorrect password");

    // Set user in App
    setUser({ name: username, role: users[username].role });
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "5px" }}>
      <h3>Login</h3>
      <select value={username} onChange={(e) => setUsername(e.target.value)} required>
        <option value="">--Select User--</option>
        {Object.keys(users).map((u) => (
          <option key={u} value={u}>{u}</option>
        ))}
      </select>
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{ marginTop: "10px" }}
      />
      <br />
      <button type="submit" style={{ marginTop: "10px" }}>Log In</button>
    </form>
  );
}

export default Login;

