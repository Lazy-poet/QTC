import { DeleteIcon } from '../Icons/Icons'
import Image from 'next/image'
import { useState } from 'react'

type Props = {
  url: string
  onDelete: (url: string) => void
  loading?: boolean
}

const Preview = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true)
  if (!props.url) return null
  return (
    <div className="relative h-48 w-full rounded-lg shadow">
      {isLoading || props.loading ? (
        <div className="absolute left-0 top-0 flex h-full w-full flex-col items-center justify-center gap-4 bg-gray-900/50 backdrop-blur-[2px]">
          <div className="flex h-full w-full animate-pulse items-center justify-center rounded bg-gray-800/20 backdrop-blur-sm">
            <svg
              className="h-10 w-10 text-gray-200 dark:text-gray-600"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 20 18"
            >
              <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z" />
            </svg>
          </div>
        </div>
      ) : (
        <span className={`absolute bottom-0 right-0 h-fit w-fit translate-x-1/2 translate-y-1/2`}>
          <DeleteIcon onClick={() => props.onDelete(props.url)} />
        </span>
      )}
      <Image
        className="h-full w-full rounded-lg object-cover"
        width={300}
        height={240}
        src={props.url}
        alt=""
        onLoad={() => {
          setIsLoading(false)
        }}
        onError={() => setIsLoading(false)}
      />
    </div>
  )
}

export default Preview
