import { useEffect, useRef } from 'react'
import isEqual from 'lodash/isEqual' // Lodash for deep comparison
import { useClaimLogicContext } from '@/contexts/ClaimLogicContext'
import { useSystemValues } from '@/contexts/ValueContext'

const DebugComponent = () => {
  const claimLogicContext = useClaimLogicContext()
  const systemValues = useSystemValues()

  // Combine context values into a single object
  const combinedValues = {
    ...claimLogicContext,
    ...systemValues,
  }

  // Use a ref to keep track of the previous values
  const prevValuesRef = useRef(combinedValues)

  const count = useRef(0)

  const changeCount = useRef<Record<string, any>>({})
  useEffect(() => {
    const prevValues = prevValuesRef.current

    // Compare current and previous values
    if (!isEqual(prevValues, combinedValues)) {
      // Log the keys that changed
      const changedKeys = (Object.keys(combinedValues) as (keyof typeof combinedValues)[]).filter(
        key => !isEqual(prevValues[key], combinedValues[key])
      )

      console.log('Changed keys on render %s:', count.current, changedKeys)

      changedKeys.forEach(key => {
        changeCount.current[key] = (changeCount.current[key] || 0) + 1
        console.log(`Value changed for "${key}" on render %s:`, count.current, {
          prev: prevValues[key],
          current: combinedValues[key],
        })
      })
    }

    // Update the ref with the current values for the next render
    prevValuesRef.current = combinedValues
    count.current++
    console.log('CHANGE COUNT FOR RENDER %s: %s', count.current, JSON.stringify(changeCount.current))
  }, [combinedValues]) // Trigger only when combinedValues changes

  return null // This component is just for debugging
}

export default DebugComponent
