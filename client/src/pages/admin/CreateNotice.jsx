import api from '../../services/api'
import { useState } from 'react'

export default function CreateNotice() {
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')

  const submit = async () => {
    await api.post('/admin/notices', {
      title,
      message,
      targetRoles: ['STUDENT', 'FACULTY']
    })
    alert('Notice published')
    setTitle('')
    setMessage('')
  }

  return (
    <div className="border p-5 rounded">
      <h3 className="text-xl font-bold mb-3">Publish Notice</h3>
      <input className="border p-2 w-full mb-2" value={title} placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <textarea className="border p-2 w-full mb-2" value={message} placeholder="Message" onChange={e => setMessage(e.target.value)} />
      <button className="bg-black text-white px-4 py-2 rounded" onClick={submit}>Publish</button>
    </div>
  )
}
