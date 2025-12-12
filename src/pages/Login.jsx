import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const [usernameOrEmail, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await login({ usernameOrEmail, password })
      nav('/')
    } catch (err) {
      alert('Login failed')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded border">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input placeholder="Username or email" value={usernameOrEmail} onChange={e=>setUsername(e.target.value)} className="w-full border rounded px-3 py-2" />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border rounded px-3 py-2" />
        <div><button className="px-4 py-2 bg-sky-600 text-white rounded">Login</button></div>
      </form>
    </div>
  )
}
