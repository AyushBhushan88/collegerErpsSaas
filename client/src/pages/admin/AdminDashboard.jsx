import api from '../../services/api'
import { useEffect, useState } from 'react'
import CreateNotice from './CreateNotice'

export default function AdminDashboard() {
  const [stats, setStats] = useState({})

  useEffect(() => {
    api.get('/admin/dashboard').then(res => setStats(res.data))
  }, [])

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Admin Dashboard</h1>
      <div className="grid grid-cols-3 gap-5 mb-10">
        <div className="p-5 bg-blue-100 rounded">Total Users: {stats.users}</div>
        <div className="p-5 bg-green-100 rounded">Students: {stats.students}</div>
        <div className="p-5 bg-yellow-100 rounded">Faculty: {stats.faculty}</div>
      </div>
      <CreateNotice />
    </div>
  )
}
