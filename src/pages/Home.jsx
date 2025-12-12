import React, { useEffect, useState, useMemo } from 'react'
import { getPosts } from '../services/postService'
import PostList from '../components/posts/PostList'
import SearchBar from '../components/posts/SearchBar'
import { Link } from 'react-router-dom'

export default function Home(){
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    getPosts().then(res => {
      setPosts(res.data.posts || res.data)
      setLoading(false)
    }).catch(()=> setLoading(false))
  }, [])

  const filteredPosts = useMemo(() => {
    if (!searchTerm.trim()) return posts

    const lowerSearchTerm = searchTerm.toLowerCase()
    return posts.filter(post => {
      const titleMatch = post.title?.toLowerCase().includes(lowerSearchTerm)
      const tagsMatch = post.tags?.some(tag => tag.toLowerCase().includes(lowerSearchTerm))
      return titleMatch || tagsMatch
    })
  }, [posts, searchTerm])

  return (
    <div className="w-full max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Latest Posts</h1>
        <Link to="/posts/new" className="text-sm px-3 py-1 border rounded">New Post</Link>
      </div>
      <SearchBar onSearch={setSearchTerm} />
      {loading ? <div>Loading...</div> : <PostList posts={filteredPosts} />}
    </div>
  )
}
