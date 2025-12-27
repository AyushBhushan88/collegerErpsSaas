import api from '../../services/api'
import { useEffect, useState } from 'react'
import MarkAttendance from './MarkAttendance'
import UploadMarks from './UploadMarks'
import UploadFile from '../common/UploadFile'

export default function FacultyDashboard() {
  const [stats, setStats] = useState({})

  useEffect(() => {
    api.get('/faculty/dashboard').then(res => setStats(res.data))
  }, [])

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Faculty Dashboard</h1>
      <div className="mb-5 p-4 bg-orange-100 rounded">Classes: {stats.classes}</div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <MarkAttendance />
        <UploadMarks />
        <div className="border p-5 rounded">
            <h3 className="text-xl font-bold mb-3">Upload Material</h3>
            <UploadFile />
        </div>
      </div>
    </div>
  )
}
