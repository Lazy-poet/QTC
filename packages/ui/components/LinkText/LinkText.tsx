import { cn } from '@qtc-repo/common/utils'

type Props = {
  text: string
  onClick?: VoidFunction
  href?: string
  hover?: boolean
  disabled?: boolean
  asTrigger?: boolean
}
const LinkText = ({ href = '#', asTrigger, ...props }: Props) => {
  const Comp = asTrigger ? 'span' : 'a'
  return (
    <Comp
      {...(!asTrigger && { href, target: '__blank', rel: 'noopener noreferrer' })}
      className={cn(
        !props.hover && 'text-blue-600 underline dark:text-blue-500',
        props.hover && !props.disabled && 'hover:text-blue-600 hover:underline dark:hover:text-blue-500',
        props.disabled && 'cursor-not-allowed opacity-70',
        asTrigger && !props.disabled && 'cursor-pointer'
      )}
      onClick={e => {
        if (!asTrigger && !href) {
          e.preventDefault()
        }
        if (props.disabled) return
        props.onClick?.()
      }}
    >
      {props.text}
    </Comp>
  )
}

export default LinkText
