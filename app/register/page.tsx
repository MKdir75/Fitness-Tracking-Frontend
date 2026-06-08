"use client";
import { useState } from "react";
import { register } from "../../lib/api";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    try {
      const data = await register(username, password);
      alert("Registered successfully: " + JSON.stringify(data));
    } catch (err) {
      alert("Register failed: " + err);
    }
  }

  return (
    <div>
      <h1>Register</h1>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}
