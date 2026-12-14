import { useEffect, useState } from 'react'

// State'i LocalStorage ile senkron tutan küçük bir hook.
// Tarayıcı depolamaya erişemezse uygulama yine de çalışır.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* depolama kapalıysa sessizce devam et */
    }
  }, [key, value])

  return [value, setValue]
}
