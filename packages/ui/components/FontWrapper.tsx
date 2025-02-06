'use client'
import { useEffect } from 'react'
import { font } from '@qtc-repo/common/constants'

const FontWrapper = () => {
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
