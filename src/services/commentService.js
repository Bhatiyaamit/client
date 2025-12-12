import api from './api'

export const listComments = (postId) => api.get(`/posts/${postId}/comments`)
export const addComment = (postId, payload) => api.post(`/posts/${postId}/comments`, payload)
