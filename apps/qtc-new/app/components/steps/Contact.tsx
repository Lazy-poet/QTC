import { useEffect } from 'react'
import { useSystemValues } from '@/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'
import Name from '../Contact/Name'

const Details = () => {
  const { titleRef, step } = useSystemValues()

  useEffect(() => {
    if (!titleRef.current) return
    if (step === STEP.CONTACT) {
      setTimeout(() => titleRef.current?.classList.add('flash'), 0)
    } else {
      titleRef.current?.classList.remove('flash')
    }
  }, [titleRef, step])

  return (
    <>
      <div className="mb-5 grid gap-5 sm:grid-cols-2">
        <Name />
      </div>
    </>
  )
}

export default Details
