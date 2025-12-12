import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function MyProfile(){
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({ displayName: '', email: '', bio: '', avatar: '' })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if(user) setForm({
      displayName: user.displayName || '',
      email: user.email || '',
      bio: user.bio || '',
      avatar: user.avatar || ''
    })
  }, [user])

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    try{
      const res = await updateProfile(form)
      setMessage({ type: 'success', text: 'Profile updated.' })
    }catch(err){
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Failed to update profile.' })
    }finally{ setSaving(false) }
  }

  if(!user) return (
    <div>
      <p>You must be logged in. <Link to="/auth/login">Login</Link></p>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto w-full ">
      <h1 className="text-2xl font-bold mb-4 flex justify-center">My Profile</h1>
      <div className="mb-6 flex justify-center">
        <img src={form.avatar || '/default-avatar.png'} alt="avatar" className="w-24 h-24 rounded-full object-cover" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Display name</label>
          <input name="displayName" value={form.displayName} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium">Avatar URL</label>
          <input name="avatar" value={form.avatar} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium">Bio</label>
          <textarea name="bio" value={form.bio} onChange={handleChange} className="w-full px-3 py-2 border rounded" rows={4} />
        </div>

        {message && (
          <div className={`p-2 text-sm ${message.type === 'error' ? 'text-red-700' : 'text-green-700'}`}>{message.text}</div>
        )}

        <div>
          <button type="submit" disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
