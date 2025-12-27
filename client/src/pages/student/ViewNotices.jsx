import api from '../../services/api'
import { useEffect, useState } from 'react'

export default function ViewNotices() {
  const [notices, setNotices] = useState([])

  useEffect(() => {
    api.get('/student/notices').then(res => setNotices(res.data))
  }, [])

  return (
    <div className="border p-5 rounded">
      <h2 className="text-xl font-bold mb-3">Notices</h2>
      {notices.map(n => (
        <div key={n._id} className="mb-3 bg-gray-50 p-2 rounded">
          <h4 className="font-bold">{n.title}</h4>
          <p className="text-sm">{n.message}</p>
        </div>
      ))}
    </div>
  )
}
