"use client"
import { useState } from 'react'

export default function ProgressChart() {
  const [progress] = useState([10, 20, 30, 40])

  return (
    <div className="bg-white shadow p-4 rounded">
      <h2 className="text-xl font-bold mb-2">Progress Chart</h2>
      <div className="flex space-x-2">
        {progress.map((p, i) => (
          <div key={i} className="bg-blue-500 h-20" style={{width: `${p}px`}}></div>
        ))}
      </div>
    </div>
  )
}
