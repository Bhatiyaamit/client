import React from 'react'
import PostEditor from '../components/posts/PostEditor'
import { createPost } from '../services/postService'
import { useNavigate } from 'react-router-dom'

export default function NewPost(){
  const nav = useNavigate()

  const submit = (payload) => {
    createPost(payload).then(res => {
      nav(`/posts/${res.data._id}`)
    }).catch(err => {
      alert('Error creating post')
    })
  }

  return (
    <div className='max-w-4xl mx-auto w-full'>
      <h1 className="text-2xl font-bold mb-4 ">Create Post</h1>
      <PostEditor onSubmit={submit} />
    </div>
  )
}
