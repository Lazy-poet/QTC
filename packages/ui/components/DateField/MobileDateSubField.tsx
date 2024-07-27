import { useRef, useEffect, MouseEvent, useState } from 'react'
import { SUBFIELD } from './type'
import { padValue, isWithinRange } from '@qtc-repo/common/utils'

type Props = {
  handleClick: (e: MouseEvent<HTMLSpanElement>, section: SUBFIELD) => void
  placeholder: string
  field: SUBFIELD
  highlightNext: VoidFunction
  highlightPrev: VoidFunction
  onChange: (val: string) => void
  minYear: number
  maxYear: number
  readOnly?: boolean
  value?: string
  highlight?: boolean
}

const DateSubField = (props: Props) => {
  const [currValue, setCurrValue] = useState('')
  const ref = useRef<HTMLSpanElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  useEffect(() => {
    setCurrValue(props.value || '')
  }, [props.value])

  useEffect(() => {
    props.highlight ? inputRef.current?.focus() : inputRef.current?.blur()
  }, [props.highlight])

  useEffect(() => {
    if (props.readOnly) return
    props.highlight
      ? window.addEventListener('keydown', keydownListener)
      : window.removeEventListener('keydown', keydownListener)
    return () => window.removeEventListener('keydown', keydownListener)
  }, [props.highlight, props.readOnly])

  useEffect(() => {
    // THIS IS ADDED TO DISABLE STORYBOOK'S DEFAULT KEYBOARD BEHAVIORS
    window.onkeyup = null
    window.onkeydown = null
  }, [])
  const validateInput = (value: string, key: string, min: number, max: number, allowLeadingZeroes = true) => {
    if (value === props.placeholder || !value.startsWith('0')) {
      if (key === '0') return // no need to track leading zeros since they get added by default
      const projectedValue = allowLeadingZeroes ? key : padValue(+key, max, 'end')
      if (+projectedValue > max) return
      value = padValue(+key, max, 'start')
    } else {
      // we determine the highest and lowest possible whole values user could enter and see if either is within range
      const minProjectedValue = +padValue(+(+value + key), max, 'end')
      const maxProjectedValue = +padValue(+(+value + key) + 1, max, 'end') - 1
      const minValWithinRange = isWithinRange(allowLeadingZeroes ? +(+value + key) : minProjectedValue, +min, max)
      const maxValWithinRange = isWithinRange(maxProjectedValue, +min, max)
      if (minValWithinRange || maxValWithinRange) {
        value = padValue(+(+value + key), max, 'start')
      } else {
        //otherwise we start a new input for the user using the last key they entered, provided the value is valid in the start position, else we reset to display the placeholder
        const minSuggestedValue = allowLeadingZeroes ? +key : +padValue(+key, max, 'end')
        const maxSuggestedValue = +padValue(+key + 1, max, 'end') - 1
        if (
          +minSuggestedValue === 0 ||
          !(isWithinRange(minSuggestedValue, +min, max) || isWithinRange(maxSuggestedValue, min, max))
        ) {
          value = props.placeholder
        } else {
          value = padValue(+key, max, 'start')
        }
      }
      if (value === padValue(0, max)) return // if the key entered could lead to us having zeroes, we discard
    }
    let paddedValue = padValue(+value, max, 'end')
    // automatically jump to next field once a valid value is received for a field
    if (!isNaN(+value) && (+paddedValue > max || +paddedValue === +value)) {
      props.highlightNext()
    }
    return value
  }

  function keydownListener(event: WindowEventMap['keydown']) {
    event.preventDefault()
    const valueRange = {
      [SUBFIELD.DAY]: { min: 1, max: 31 },
      [SUBFIELD.MONTH]: { min: 1, max: 12 },
      [SUBFIELD.YEAR]: { min: props.minYear, max: props.maxYear },
    }
    let value = ref.current!.innerText
    let key = event.key
    const max = valueRange[props.field].max
    const min = valueRange[props.field].min
    if (key === 'ArrowLeft') {
      props.highlightPrev()
    } else if (key === 'ArrowRight') {
      props.highlightNext()
    } else if (key === 'ArrowUp') {
      const nextValue = +value + 1 <= max ? +value + 1 : min
      value = padValue(nextValue, max, 'start')
    } else if (key === 'ArrowDown') {
      const nextValue = +value - 1 >= min ? +value - 1 : max
      value = padValue(nextValue, max, 'start')
    } else if (key === 'Backspace') {
      if (value === props.placeholder) {
        props.highlightPrev()
      }
      value = props.placeholder
    } else if (isNaN(Number(key))) {
      return
    } else {
      value = validateInput(value, key, min, max, props.field !== SUBFIELD.YEAR) || value
    }
    setCurrValue(value)
    props.onChange(value === props.placeholder ? '' : value)
  }

  return (
    <div className="relative">
      <span
        ref={ref}
        className={`${props.highlight ? 'bg-blue-300 text-gray-700' : ''}`}
        style={{ WebkitTextFillColor: props.highlight ? '#374151' : 'inherit' }}
        onClick={e => props.handleClick(e, props.field)}
      >
        {currValue ? currValue : props.placeholder}
      </span>
      <input type="tel" className="absolute top-0 -z-[999] h-full w-24 w-full" ref={inputRef} value="" />
    </div>
  )
}

export default DateSubField
