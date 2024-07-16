import React, { ReactNode } from 'react'

type Props = {
  /**
   * Element to be displayed between divider
   */
  children: ReactNode
}
const Divider = ({ children }: Props) => {
  return (
    <div
      className={
        'border-gray-900/0.2 m-0 my-4 flex shrink-0 whitespace-nowrap border-0 text-center before:w-full before:self-center before:border-t-2 before:border-t-gray-200 before:content-[""] after:w-full after:self-center after:border-t-2 after:border-t-gray-200 after:content-[""] dark:border-gray-400 dark:before:border-t-gray-700 dark:after:border-t-gray-700 '
      }
    >
      <span className={'inline-block px-[0.6rem] text-gray-500 dark:text-gray-400 '}>{children}</span>
    </div>
  )
}

export default Divider
