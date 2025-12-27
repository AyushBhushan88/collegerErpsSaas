import api from '../../services/api'
import { useEffect, useState } from 'react'
import ViewAttendance from './ViewAttendance'
import ViewResults from './ViewResults'
import ViewNotices from './ViewNotices'

export default function StudentDashboard() {
  const [stats, setStats] = useState({})

  useEffect(() => {
    api.get('/student/dashboard').then(res => setStats(res.data))
  }, [])

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Student Dashboard</h1>
      <div className="grid grid-cols-2 gap-5 mb-10">
        <div className="p-5 bg-indigo-100 rounded">Attendance: {stats.attendance}</div>
        <div className="p-5 bg-purple-100 rounded">Notices: {stats.notices}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <ViewAttendance />
         <ViewResults />
         <ViewNotices />
      </div>
    </div>
  )
}
