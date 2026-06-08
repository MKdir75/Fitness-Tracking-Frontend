"use client";
import { useState } from "react";
import { login } from "../../lib/api";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const data = await login(username, password);
      localStorage.setItem("token", data.access_token);
      alert("Login successful! Token saved.");
    } catch (err) {
      alert("Login failed: " + err);
    }
  }

  return (
    <div>
      <h1>Login</h1>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
