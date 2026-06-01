import { useRealtimeConnection } from '../hooks/useRealtimeConnection'

export default function ConnectivityBanner() {
  const { isConnected } = useRealtimeConnection()

  if (isConnected) return null

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed top-16 left-0 right-0 z-50 flex items-center justify-center gap-3 bg-yellow-400 px-4 py-2 text-sm font-medium text-yellow-900 shadow-md"
    >
      {/* Spinner */}
      <svg
        className="h-4 w-4 animate-spin"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      <span>Connection lost. Reconnecting...</span>
    </div>
  )
}
