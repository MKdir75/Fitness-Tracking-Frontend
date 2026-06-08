"use client";
import { useState } from "react";
import { addProgress } from "../../lib/api";  

export default function ProgressPage() {
  const [value, setValue] = useState(0);

  async function handleAddProgress() {
    try {
      const data = await addProgress(value);  
      alert("Progress added: " + JSON.stringify(data));
    } catch (err) {
      alert("Error: " + err);
    }
  }

  return (
    <div>
      <h1>Add Progress</h1>
      <input
        type="number"
        placeholder="Progress value"
        onChange={e => setValue(Number(e.target.value))}
      />
      <button onClick={handleAddProgress}>Add Progress</button>
    </div>
  );
}
