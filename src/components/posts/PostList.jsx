import React from 'react'
import PostCard from './PostCard'

export default function PostList({ posts }){
  if(!posts || posts.length === 0) return <div>No posts yet.</div>
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {posts.map(p => <PostCard key={p._id} post={p} />)}
    </div>
  )
}
