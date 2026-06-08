export default function WearableIntegration() {
  const mockData = { steps: 5000, heartRate: 75 }

  return (
    <div className="bg-white shadow p-4 rounded">
      <h2 className="text-xl font-bold mb-2">Wearable Integration</h2>
      <p>Steps: {mockData.steps}</p>
      <p>Heart Rate: {mockData.heartRate} bpm</p>
    </div>
  )
}
