import { type ReactNode } from 'react'
import SidePanel from '@/components/SidePanel'

interface WrapperProps {
  children: ReactNode
}

const Wrapper = ({ children }: WrapperProps) => {
  return (
    <section data-testid="claim_wrapper">
      <div className="justify-start lg:flex">
        <div className="mx-auto flex min-h-screen flex-col items-start justify-start px-4 sm:px-8 lg:w-[45rem] xl:px-0">
          {children}
        </div>
        <div className="hidden w-full max-w-md p-12 lg:block lg:h-auto" />
        <div className="absolute right-0 z-10">
          <SidePanel />
        </div>
      </div>
    </section>
  )
}
export default Wrapper
;``
