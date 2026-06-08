"use client";
import { useState } from "react";
import { addExercise } from "../../lib/api";  

export default function ExercisePage() {
  const [name, setName] = useState("");

  async function handleAddExercise() {
    try {
      const data = await addExercise(name);  
      alert("Exercise added: " + JSON.stringify(data));
    } catch (err) {
      alert("Error: " + err);
    }
  }

  return (
    <div>
      <h1>Add Exercise</h1>
      <input
        type="text"
        placeholder="Exercise name"
        onChange={e => setName(e.target.value)}
      />
      <button onClick={handleAddExercise}>Add Exercise</button>
    </div>
  );
}
