import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Header(){
  const { user, logout } = useAuth()
  return (
    <header className="bg-white shadow px-5 flex justify-center">
      <div className="container flex items-center justify-between py-4">
        <Link to='/' className="text-xl font-bold">SimpleBlog</Link>
        <nav className="flex items-center gap-4">
          <Link to='/'>Home</Link>
          {user ? (
            <>
              <Link to="/profile" className="flex items-center">
                <img 
                  src={user.avatar || '/default-avatar.png'} 
                  alt="profile" 
                  className="w-8 h-8 rounded-full object-cover"
                />
              </Link>
              <Link to='/posts/new' className="px-3 py-1 border rounded">New Post</Link>
              <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to='/auth/login'>Login</Link>
              <Link to='/auth/register' className="px-3 py-1 border rounded">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
