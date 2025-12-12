import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getPost } from '../services/postService'
import { listComments, addComment } from '../services/commentService'
import PostDetail from '../components/posts/PostDetail'
import CommentList from '../components/comments/CommentList'
import CommentForm from '../components/comments/CommentForm'
import { useAuth } from '../context/AuthContext'

export default function PostPage(){
  const { id } = useParams()
  const { user } = useAuth()
  const nav = useNavigate()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])

  useEffect(() => {
    getPost(id).then(r=>setPost(r.data)).catch(()=>{})
    listComments(id).then(r=>setComments(r.data)).catch(()=>{})
  }, [id])

  const handleComment = (payload) => {
    addComment(id, payload).then(r => {
      setComments(prev => [...prev, r.data])
    })
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto w-full">
      <div className="mb-4">
        <div className="-mx-4 px-4">
          <button onClick={() => nav(-1)} className="px-3 py-2 border rounded text-sm">Back</button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex-1 mr-4">
          <PostDetail post={post} />
        </div>
        {post && user && (post.author?._id === user._id || post.author?._id === user.id) && (
          <div className="ml-4">
            <Link to={`/posts/${id}/edit`} className="px-3 py-2 border rounded bg-yellow-50 text-sm">Edit</Link>
          </div>
        )}
      </div>
      <section>
        <h3 className="text-lg font-semibold">Comments</h3>
        <CommentList comments={comments} />
        <div className="mt-4">
          <CommentForm onSubmit={handleComment} />
        </div>
      </section>
    </div>
  )
}
