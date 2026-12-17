import { useEffect, useState } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sunita-theme') || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('sunita-theme', theme)
  }, [theme])
  return { theme, toggleTheme: () => setTheme((value) => value === 'light' ? 'dark' : 'light') }
}
