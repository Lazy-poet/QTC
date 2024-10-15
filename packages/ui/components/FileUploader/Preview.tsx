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
        <span
          role="button"
          title="delete image"
          className={`absolute bottom-0 right-0 inline-flex h-5 w-5 translate-x-1/2 translate-y-1/2  cursor-pointer items-center justify-center rounded-full bg-red-200 text-[#DE350B] hover:bg-red-300 dark:bg-red-500 dark:text-white dark:hover:bg-red-600`}
          onClick={() => props.onDelete(props.url)}
        >
          <svg height="16" width="16" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path
              fill={'currentColor'}
              d="M14.348 14.849c-0.469 0.469-1.229 0.469-1.697 0l-2.651-3.030-2.651 3.029c-0.469 0.469-1.229 0.469-1.697 0-0.469-0.469-0.469-1.229 0-1.697l2.758-3.15-2.759-3.152c-0.469-0.469-0.469-1.228 0-1.697s1.228-0.469 1.697 0l2.652 3.031 2.651-3.031c0.469-0.469 1.228-0.469 1.697 0s0.469 1.229 0 1.697l-2.758 3.152 2.758 3.15c0.469 0.469 0.469 1.229 0 1.698z"
            ></path>
          </svg>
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
