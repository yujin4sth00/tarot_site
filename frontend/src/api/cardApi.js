import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const apiClient = axios.create({
  baseURL: API_BASE_URL,
})

export async function fetchCards(arcanaScope) {
  const params = arcanaScope === 'MAJOR' ? { arcana: 'MAJOR' } : {}
  const { data } = await apiClient.get('/api/cards', { params })
  return data.data
}

export function resolveImageUrl(imageUrl) {
  return `${API_BASE_URL}${imageUrl}`
}
