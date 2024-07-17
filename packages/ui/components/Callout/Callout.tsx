import React, { ReactNode } from 'react'
type Props = {
  content: ReactNode
}
const Callout = ({ content }: Props) => {
  return (
    <div
      data-testid="callout"
      className="relative my-10 w-full max-w-[calc(100vw-40px)] bg-[#FFEC51] p-[30px] text-center text-gray-900 sm:ml-[30px] sm:w-[350px]"
    >
      <div className="absolute -bottom-[14px] left-[60px] h-0 w-0 border-x-[15px] border-b-0 border-t-[15px] border-x-transparent border-b-transparent border-t-[#FFEC51] sm:left-0 sm:top-1/2  sm:-translate-x-full sm:-translate-y-1/2 sm:border-y-[30px] sm:border-l-0 sm:border-r-[30px] sm:border-y-transparent sm:border-l-transparent sm:border-r-[#FFEC51]" />
      {content}
    </div>
  )
}

export default Callout
