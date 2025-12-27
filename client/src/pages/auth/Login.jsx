import api from '../../services/api'
import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = async () => {
    try {
      const res = await api.post('/auth/login', { email, password })
      login(res.data)
      
      if(res.data.role === 'ADMIN') navigate('/admin')
      else if(res.data.role === 'FACULTY') navigate('/faculty')
      else if(res.data.role === 'STUDENT') navigate('/student')
      
    } catch(err) {
      alert('Login Failed')
    }
  }

  return (
    <div className="flex h-screen justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">ERP Login</h2>
        <input className="border p-2 w-full mb-3" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input className="border p-2 w-full mb-3" placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
        <button className="bg-blue-600 text-white w-full p-2 rounded" onClick={submit}>Login</button>
      </div>
    </div>
  )
}
