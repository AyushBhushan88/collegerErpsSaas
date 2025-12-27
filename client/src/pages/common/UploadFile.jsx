import api from '../../services/api'
import { useState } from 'react'

export default function UploadFile() {
  const [file, setFile] = useState(null)

  const submit = async () => {
    if(!file) return
    const form = new FormData()
    form.append('file', file)
    form.append('category', 'ASSIGNMENT')
    
    try {
        await api.post('/files', form)
        alert('Uploaded successfully')
    } catch (e) {
        alert('Upload failed')
    }
  }

  return (
    <div>
      <input type="file" className="mb-2" onChange={e => setFile(e.target.files[0])} />
      <button className="bg-gray-800 text-white px-3 py-1 rounded text-sm" onClick={submit}>Upload</button>
    </div>
  )
}
