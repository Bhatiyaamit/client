import React, { useState } from 'react'

export default function SearchBar({ onSearch }){
  const [searchTerm, setSearchTerm] = useState('')

  const handleChange = (e) => {
    const term = e.target.value
    setSearchTerm(term)
    onSearch(term)
  }

  const handleClear = () => {
    setSearchTerm('')
    onSearch('')
  }

  return (
    <div className="w-full mb-6">
      <div className="relative">
        <input 
          type="text" 
          placeholder="Search posts by title or tags..." 
          value={searchTerm}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {searchTerm && (
          <button 
            onClick={handleClear}
            className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}
