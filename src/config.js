export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const authHeaders = () => ({
  Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN ?? ''}`,
  'Content-Type': 'application/json'
})
