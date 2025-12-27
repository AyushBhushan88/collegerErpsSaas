import api from '../../services/api'
import { useEffect, useState } from 'react'

export default function ViewResults() {
  const [data, setData] = useState(null)

  useEffect(() => {
    api.get('/student/results').then(res => setData(res.data))
  }, [])

  if (!data) return <div className="border p-5 rounded">Loading results...</div>

  return (
    <div className="border p-5 rounded">
      <h2 className="text-xl font-bold mb-3">GPA: {data.gpa}</h2>
      {data.marks.map(m => (
        <p key={m._id} className="border-b py-1">{m.subject?.name} - {m.exam?.name} : <b>{m.marksObtained}</b></p>
      ))}
    </div>
  )
}
