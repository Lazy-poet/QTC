import { useEffect, useRef, useMemo } from 'react'
import { isEqual } from 'lodash'

export function useDeepCompareMemoize<T>(value: T) {
  const ref = useRef<T>(value)
  const signalRef = useRef<number>(0)
  if (!isEqual(value, ref.current)) {
    ref.current = value
    signalRef.current += 1
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => ref.current, [signalRef.current])
}

const useDeepCompareEffect = (callback: () => void, dependencies: any[]) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(callback, useDeepCompareMemoize(dependencies))
}

export default useDeepCompareEffect
