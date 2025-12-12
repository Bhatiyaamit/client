import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPosts } from '../services/postService'
import PostList from '../components/posts/PostList'

export default function Profile(){
  const { userId } = useParams()
  const [posts, setPosts] = useState([])

  useEffect(() => {
    getPosts({ author: userId }).then(r => setPosts(r.data.posts || r.data)).catch(()=>{})
  }, [userId])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">User's Posts</h1>
      <PostList posts={posts} />
    </div>
  )
}
