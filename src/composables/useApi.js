// composables/useApi.js — Wrapper for JSONPlaceholder API
import { ref } from 'vue'

const BASE = 'https://jsonplaceholder.typicode.com'

export function useApi() {
  const loading = ref(false)
  const error   = ref(null)

  async function request(path) {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${BASE}${path}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await res.json()
    } catch (e) {
      error.value = e.message
      return null
    } finally {
      loading.value = false
    }
  }

  // GET /users → array of 10 users
  async function getUsers() {
    return request('/users')
  }

  // GET /users/:id
  async function getUser(id) {
    return request(`/users/${id}`)
  }

  // GET /posts → dipakai sebagai "sumber daya" di dashboard
  async function getPosts() {
    return request('/posts?_limit=6')
  }

  // GET /todos → untuk stats
  async function getTodos() {
    return request('/todos?_limit=10')
  }

  return { loading, error, getUsers, getUser, getPosts, getTodos }
}
