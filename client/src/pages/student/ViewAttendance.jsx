import api from '../../services/api'
import { useEffect, useState } from 'react'

export default function ViewAttendance() {
  const [data, setData] = useState([])

  useEffect(() => {
    api.get('/student/attendance').then(res => setData(res.data))
  }, [])

  return (
    <div className="border p-5 rounded">
      <h2 className="text-xl font-bold mb-3">My Attendance</h2>
      {data.length === 0 ? <p>No records</p> : data.map(a => (
        <p key={a._id} className="border-b py-1">{a.subject?.name} - <span className={a.status === 'PRESENT' ? 'text-green-600' : 'text-red-600'}>{a.status}</span></p>
      ))}
    </div>
  )
}
