import WorkoutLog from '../../components/WorkoutLog'
import ProgressChart from '../../components/ProgressChart'
import GoalSetting from '../../components/GoalSetting'
import WearableIntegration from '../../components/WearableIntegration'

export default function Dashboard() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <WorkoutLog />
      <ProgressChart />
      <GoalSetting />
      <WearableIntegration />
    </div>
  )
}
