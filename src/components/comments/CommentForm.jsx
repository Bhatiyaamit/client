import React, { useState } from 'react'

export default function CommentForm({ onSubmit, allowAnonymous = true }){
  const [authorName, setAuthorName] = useState('')
  const [content, setContent] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if(!content) return
    onSubmit({ content, authorName: allowAnonymous ? authorName : undefined })
    setContent('')
    setAuthorName('')
  }

  return (
    <form onSubmit={submit} className="space-y-2 bg-white p-4 rounded border">
      {allowAnonymous && (
        <div>
          <input placeholder="Your name (optional)" value={authorName} onChange={e=>setAuthorName(e.target.value)} className="w-full border rounded px-3 py-2" />
        </div>
      )}
      <div>
        <textarea placeholder="Write a comment" value={content} onChange={e=>setContent(e.target.value)} rows={4} className="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <button className="px-3 py-1 bg-sky-600 text-white rounded">Comment</button>
      </div>
    </form>
  )
}
