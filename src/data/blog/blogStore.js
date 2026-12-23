import { useSyncExternalStore } from 'react'
import { sampleBlogPosts } from './blogModel.js'

const storageKey = 'psicohabit.blog.v1'
const changeEvent = 'psicohabit:blog-change'
let cachedValue
let cachedPosts = sampleBlogPosts

export function readBlogPosts() {
  try {
    const value = window.localStorage.getItem(storageKey)
    if (value !== cachedValue) {
      const posts = value === null ? sampleBlogPosts : JSON.parse(value)
      cachedPosts = Array.isArray(posts) ? posts : sampleBlogPosts
      cachedValue = value
    }
    return cachedPosts
  } catch {
    return sampleBlogPosts
  }
}

function subscribe(callback) {
  function onStorage(event) {
    if (event.key === storageKey || event.key === null) callback()
  }
  window.addEventListener(changeEvent, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(changeEvent, callback)
    window.removeEventListener('storage', onStorage)
  }
}

export function useBlogPosts() {
  return useSyncExternalStore(subscribe, readBlogPosts, () => sampleBlogPosts)
}

export function changeBlogPosts(change) {
  const next = change(readBlogPosts())
  window.localStorage.setItem(storageKey, JSON.stringify(next))
  window.dispatchEvent(new Event(changeEvent))
  return next
}
