'use client'
import LinearProgress from '@mui/material/LinearProgress'
import { useEffect, useRef, useState } from 'react'

function createRandomArray(n: number) {
  let numbers = []
  let total = 100

  for (let i = 0; i < n - 1; i++) {
    let number = Math.min(25, Math.max(5, Math.random() * total))
    total -= number
    numbers.push(number)
  }

  // balancing the deficit
  numbers[0] = numbers[0] + total
  return numbers
}

type Props = {
  /**
   * loader duration
   */
  timer: number
  /**
   * restart loader after timer ends
   */
  loop?: boolean
}
export default function LinearBuffer({ timer, loop }: Props) {
  const numBuffers = Math.ceil(timer / 500)
  const incrementRef = useRef<{ index: number; arr: number[] }>({ index: 0, arr: [] })
  const timerRef = useRef<any>(null)
  const [progress, setProgress] = useState(0)
  const [buffer, setBuffer] = useState(10)

  const progressRef = useRef(() => {})

  const cleanup = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    setProgress(0)
    setBuffer(10)
    incrementRef.current.index = 0
  }

  useEffect(() => {
    progressRef.current = () => {
      if (progress < 100) {
        const incrementValue = incrementRef.current.arr[incrementRef.current.index]
        setProgress(progress + incrementValue)
        setBuffer(progress + incrementValue + Math.random() * 10) // Random increment for buffer
        incrementRef.current.index++
      } else if (loop) {
        cleanup()
      }
    }
  })

  useEffect(() => {
    cleanup()
    incrementRef.current.arr = createRandomArray(numBuffers)
    const timer = setInterval(() => {
      progressRef.current()
    }, 500)

    timerRef.current = timer
    return () => {
      clearInterval(timer)
    }
  }, [timer, loop])

  return (
    <div className={'w-full text-[#00A400]'}>
      <LinearProgress
        variant="buffer"
        value={progress}
        valueBuffer={buffer}
        color={'inherit'}
        sx={{
          height: '8px',
          borderRadius: '4px',
          '& .MuiLinearProgress-bar1Buffer': {
            height: '8px',
            borderRadius: '4px',
          },
          '& .MuiLinearProgress-dashed': {
            top: '50%',
            transform: 'translateY(-25%)',
          },
        }}
      />
    </div>
  )
}
