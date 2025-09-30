import { createAsyncThunk } from '@reduxjs/toolkit'

// Simple demo API (no key): JSONPlaceholder
export const fetchPosts = createAsyncThunk(
  'example/fetchPosts',
  async (_, { rejectWithValue, signal }) => {
    try {
      const controller = new AbortController()
      signal.addEventListener('abort', () => controller.abort())
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5', { signal: controller.signal })
      if (!res.ok) return rejectWithValue(`HTTP ${res.status}`)
      const data = await res.json()
      // Map to a slimmer shape
      return data.map(p => ({ id: p.id, title: p.title }))
    } catch (err) {
      return rejectWithValue(err?.message ?? 'Unknown error')
    }
  }
)
