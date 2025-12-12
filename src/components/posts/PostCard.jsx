import React from 'react'
import { Link } from 'react-router-dom'

export default function PostCard({ post }){
  return (
    <article className="border rounded bg-white p-4 flex flex-col h-full">
      <h2 className="text-lg font-semibold"><Link to={`/posts/${post._id}`}>{post.title}</Link></h2>
      <p className="text-sm text-gray-600">By {post.author?.displayName || post.author?.username}</p>
      <p className="mt-2 text-gray-700 grow">{post.excerpt || (post.content || '').slice(0,150) + '...'}</p>
      
      {post.tags && post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((tag, idx) => (
            <span key={idx} className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
              #{tag}
            </span>
          ))}
        </div>
      )}
      
      <div className="mt-4"><Link to={`/posts/${post._id}`} className="text-sm">Read →</Link></div>
    </article>
  )
}
