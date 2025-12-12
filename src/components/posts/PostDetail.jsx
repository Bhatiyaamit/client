import React from 'react'

export default function PostDetail({ post }){
  if(!post) return null
  return (
    <article className="prose lg:prose-xl max-w-none bg-white p-6 rounded border">
      <h1>{post.title}</h1>
      <p className="text-sm text-gray-600">By {post.author?.displayName || post.author?.username} — {new Date(post.createdAt).toLocaleString()}</p>
      <div className="mt-4" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  )
}
