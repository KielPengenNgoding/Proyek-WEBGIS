import { useEffect, useState } from 'react'

/**
 * Toast notification ringan.
 * Props:
 *   message  : string
 *   type     : 'success' | 'error' | 'info'
 *   onClose  : () => void
 *   duration : number (ms, default 3000)
 */
export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => { setVisible(false); setTimeout(onClose, 300) }, duration)
    return () => clearTimeout(t)
  }, [duration, onClose])

  const styles = {
    success: 'bg-green-600 text-white',
    error:   'bg-red-600   text-white',
    info:    'bg-blue-600  text-white',
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️' }

  return (
    <div
      className={`
        fixed bottom-6 left-1/2 -translate-x-1/2 z-[3000]
        flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl
        text-sm font-medium transition-all duration-300
        ${styles[type]}
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
    >
      <span>{icons[type]}</span>
      <span>{message}</span>
      <button onClick={() => { setVisible(false); setTimeout(onClose, 300) }}
        className="ml-2 opacity-70 hover:opacity-100 text-lg leading-none">
        ✕
      </button>
    </div>
  )
}