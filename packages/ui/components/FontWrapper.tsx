'use client'
import { font, STEP } from '@qtc-repo/common/constants'
import React, { useEffect } from 'react'

type Props = {}

const FontWrapper = (props: Props) => {
  useEffect(() => {
    document.documentElement.style.fontFamily = font.style.fontFamily
  }, [])
  return (
    <>
      {' '}
      <style jsx>{`
        * {
          font-family: ${font.style.fontFamily};
        }
      `}</style>
    </>
  )
}

export default FontWrapper
