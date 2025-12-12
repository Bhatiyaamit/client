import React, { useState, useEffect } from 'react'

export default function PostEditor({ initial = {}, onSubmit }){
  const [title, setTitle] = useState(initial?.title || '')
  const [content, setContent] = useState(initial?.content || '')
  const [tags, setTags] = useState((initial?.tags || []).join(', '))

  // Sync local state when `initial` prop updates (e.g. after fetching post)
  useEffect(() => {
    setTitle(initial?.title || '')
    setContent(initial?.content || '')
    setTags((initial?.tags || []).join(', '))
  }, [initial])

  const submit = (e) => {
    e.preventDefault()
    const payload = { title, content, tags: tags.split(',').map(t => t.trim()).filter(Boolean) }
    onSubmit(payload)
  }

  return (
    <form onSubmit={submit} className="space-y-4 w-full">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Content (HTML or Markdown)</label>
        <textarea value={content} onChange={e=>setContent(e.target.value)} rows={10} className="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Tags (comma separated)</label>
        <input value={tags} onChange={e=>setTags(e.target.value)} className="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded">Save</button>
      </div>
    </form>
  )
}
