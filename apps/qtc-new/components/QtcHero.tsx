import React, { MouseEvent } from 'react'
import NextButton from '@qtc-repo/ui/components/Button/NextButton'
import Image from 'next/image'
import HeroImg from '@qtc-repo/assets/images/hero.png'
import { useSystemValues } from '@/contexts/ValueContext'
import { STEP } from '@qtc-repo/common/constants'

const QtcHero = () => {
  const { brand, setStep, setReady, nextButtonRef, stepLoading } = useSystemValues()
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    setStep(STEP.EARNINGS)
    setReady(true)
  }

  return (
    <>
      <div className="mx-auto max-w-screen-xl px-4 py-8 md:px-20 lg:py-24" style={{ opacity: brand === null ? 0 : 1 }}>
        <div className="grid lg:grid-cols-12 lg:gap-8 xl:gap-0">
          <div className="mr-auto place-self-center lg:col-span-7">
            <h1 className="mb-4 max-w-2xl text-4xl font-extrabold leading-none tracking-tight text-gray-900 dark:text-white md:text-5xl xl:text-6xl">
              Claim Your PPI Tax Refund Today!
            </h1>
            <p className="mb-6 max-w-2xl font-light text-gray-500 dark:text-gray-400 md:text-lg lg:mb-8 lg:text-xl">
              Now you can claim a tax refund in 60 seconds…
              <i>Guaranteed!</i> – simply click the button below to get started!
            </p>

            <NextButton
              onClick={handleClick}
              timer={'It only takes a minute!'}
              label={'Start now'}
              loading={stepLoading}
              buttonRef={nextButtonRef}
            />
          </div>
          <div className="hidden lg:col-span-5 lg:mt-0 lg:flex">
            <Image className="min-h-[460px] object-cover" src={HeroImg} alt="mockup" quality={100} loading={'lazy'} />
          </div>
        </div>
      </div>
    </>
  )
}

export default QtcHero
