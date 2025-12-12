import React, { useEffect, useState } from 'react'
import { getPost, updatePost } from '../services/postService'
import PostEditor from '../components/posts/PostEditor'
import { useParams, useNavigate } from 'react-router-dom'

export default function EditPost(){
  const { id } = useParams()
  const nav = useNavigate()
  const [post, setPost] = useState(null)

  useEffect(() => {
    getPost(id).then(r=>setPost(r.data)).catch(()=>{})
  }, [id])

  const submit = (payload) => {
    updatePost(id, payload).then(res => {
      nav(`/posts/${id}`)
    }).catch(()=> alert('Update failed'))
  }

  return (
    <div className="max-w-4xl w-full mx-auto">
      <div className="mb-4">
        <div className="-mx-4 px-4 flex items-center">
          <button onClick={() => nav(-1)} className="px-3 py-2 border rounded text-sm mr-4">Back</button>
          <h1 className="text-2xl font-bold">Edit Post</h1>
        </div>
      </div>

      <PostEditor initial={post} onSubmit={submit} />
    </div>
  )
}
