import React from 'react'

export default function CommentList({ comments }){
  if(!comments || comments.length === 0) return <div>No comments yet.</div>
  return (
    <div className="space-y-3">
      {comments.map(c => (
        <div key={c._id} className="bg-white p-3 rounded border">
          <p className="text-sm text-gray-600">{c.authorName || c.author}</p>
          <p className="mt-1">{c.content}</p>
        </div>
      ))}
    </div>
  )
}
