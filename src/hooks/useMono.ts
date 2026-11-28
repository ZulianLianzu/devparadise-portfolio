import { useEffect, useState } from 'react'

const KEY = 'dp-mono'

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function useMono() {
  const [mono, setMono] = useState(read)

  useEffect(() => {
    document.documentElement.classList.toggle('mono', mono)
    try {
      localStorage.setItem(KEY, mono ? '1' : '0')
    } catch {
      // almacenamiento no disponible: el cambio sigue aplicando en la sesión
    }
  }, [mono])

  return { mono, toggle: () => setMono((value) => !value) }
}
