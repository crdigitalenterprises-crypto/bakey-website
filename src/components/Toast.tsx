import { useEffect } from 'react'

export default function Toast({ message, show }: { message: string; show: boolean }) {
  useEffect(() => {}, [show])
  if (!show) return null
  return <div className="toast">{message}</div>
}
