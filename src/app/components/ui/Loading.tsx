import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import cn from '@lib/cn'

type LoadingProps = {
  /** Loading message */
  message?: string
  /** Size of the loading spinner */
  size?: 'sm' | 'md' | 'lg'
  /** Full width container */
  fullWidth?: boolean
  /** Custom className */
  className?: string
}

const sizeStyles = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
}

function Loading({ message, size = 'md', fullWidth = false, className }: LoadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-8',
        fullWidth && 'w-full',
        className,
      )}
    >
      <FontAwesomeIcon
        icon="circle-notch"
        spin
        className={cn(
          'text-cyan-400',
          sizeStyles[size],
        )}
      />
      {message && (
        <p className="text-sm text-slate-400">{message}</p>
      )}
    </div>
  )
}

export default Loading
export type { LoadingProps }

