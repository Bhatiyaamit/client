import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import PostPage from './pages/PostPage'
import NewPost from './pages/NewPost'
import EditPost from './pages/EditPost'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import MyProfile from './pages/MyProfile'
import { useAuth } from './context/AuthContext'

function Protected({ children }){
  const { user, loading } = useAuth()
  if(loading) return <div className="flex items-center justify-center py-10">Loading...</div>
  if(!user) return <Navigate to="/auth/login" replace />
  return children
}

export default function RoutesApp(){
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/posts/:id' element={<PostPage />} />
      <Route path='/posts/new' element={<Protected><NewPost /></Protected>} />
      <Route path='/posts/:id/edit' element={<Protected><EditPost /></Protected>} />
      <Route path='/auth/login' element={<Login />} />
      <Route path='/auth/register' element={<Register />} />
      <Route path='/profile' element={<Protected><MyProfile /></Protected>} />
      <Route path='/profile/:userId' element={<Profile />} />
      <Route path='*' element={<div>Not Found</div>} />
    </Routes>
  )
}
