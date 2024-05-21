import React from 'react'

const ClaimSkeleton = () => {
  return (
    <div
      role={'status'}
      className={`opacity-1 left-0 w-full animate-pulse px-1 transition-[opacity,left] duration-[500ms] ease-in`}
    >
      {/*TITLE*/}
      <div className="mx-auto w-full pt-4 text-center lg:pt-8">
        <h1 className="mx-auto mb-4 max-w-screen-xl text-left text-4xl font-extrabold leading-none tracking-tight text-gray-900 dark:text-white md:text-5xl">
          <span className={'block h-10 w-48 rounded-lg bg-gray-200 dark:bg-gray-700'} />
        </h1>
        <div className="mx-auto max-w-screen-xl text-left text-lg font-normal text-gray-500 dark:text-gray-400">
          <>
            <span className={'mb-2.5 block h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700'} />
            <span className={'mb-2.5 block h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700'} />
            <span className={'block h-3 w-1/2 rounded-full bg-gray-200 dark:bg-gray-700'} />
          </>
        </div>
      </div>

      {/*FORM*/}
      <ClaimFormSkeleton />

      {/*BUTTON*/}
      <div className={'mb-8 md:mb-20'}>
        <div className={'h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700 md:h-20'} />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  )
}

export const ClaimFormSkeleton = () => {
  return (
    <div role={'status'} className={'mb-10 mt-6 animate-pulse'}>
      <span className={'mb-2 block h-8 w-[200px] rounded-lg bg-gray-200 dark:bg-gray-700'} />
      <div className="mb-5 grid gap-5 sm:grid-cols-2 ">
        <span className={'block h-16 w-full  rounded-lg bg-gray-200 dark:bg-gray-700'} />
        <span className={'block h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700'} />
      </div>
      <span className={'mb-2 block h-8 w-[200px] rounded-lg bg-gray-200 dark:bg-gray-700'} />
      <span className={'mb-2 block h-16 w-full rounded-lg bg-gray-200 dark:bg-gray-700'} />
      <span className={'block h-2 w-1/3 rounded-lg bg-gray-200 dark:bg-gray-700'} />
      <span className="sr-only">Loading...</span>
    </div>
  )
}
export default ClaimSkeleton
