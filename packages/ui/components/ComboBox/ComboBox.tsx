import React, { ReactNode, useEffect, useRef, useState } from 'react'
import { Check, ChevronsUpDown, Plus } from 'lucide-react'
import { Button } from '../shadcn/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@qtc-repo/ui/components/shadcn/command'
import { Popover, PopoverContent, PopoverTrigger } from '@qtc-repo/ui/components/shadcn/popover'
import { cn } from '@qtc-repo/common/utils'

export type Props = {
  /**
   * The field name
   */
  name: string
  /**
   * The field id
   */
  id: string
  /**
   * The field label
   */
  label?: ReactNode
  /**
   * The value binded to field
   */
  value: string
  /**
   * Options to be rendered in the combobox menu
   */
  options: { label: string; value: string; disabled?: boolean }[]
  onChange: (value: string) => void
  onCreate: (query: string) => void
  onFocus?: () => void
  onBlur?: () => void
  readOnly?: boolean
  /**
   * Apply success class
   */
  success?: boolean
  /**
   * Apply error class
   */
  error?: boolean
  /**
   * Field placeholder value.
   * @defaultValue Select...
   */
  placeholder?: string
}

const ShadcnSelect = ({
  name,
  id,
  label,
  value,
  options,
  onChange,
  onFocus,
  onCreate,
  onBlur,
  readOnly,
  success,
  error,
  placeholder = 'Select...',
}: Props) => {
  const [open, setOpen] = React.useState(false)
  const selectedOption = options.find(option => option.value === value)
  const comboboxWrapper = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(200)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const handleResize = (entries: ResizeObserverEntry[]) => {
      for (let entry of entries) {
        if (entry.contentBoxSize) {
          // Use contentBoxSize if supported
          setWidth(entry.contentBoxSize[0].inlineSize)
        } else {
          // Fallback to boundingClientRect
          setWidth(entry.contentRect.width)
        }
      }
    }

    const observer = new ResizeObserver(handleResize)

    if (comboboxWrapper.current) {
      observer.observe(comboboxWrapper.current) // Start observing the div
    }

    return () => {
      if (comboboxWrapper.current) {
        observer.unobserve(comboboxWrapper.current)
      }
      observer.disconnect()
    }
  }, [])

  const createOption = () => {
    onCreate(query)
    setQuery('')
  }

  return (
    <div
      data-testid="combobox-select-main"
      className={cn('w-full', success && 'success', error && 'error')}
      ref={comboboxWrapper}
    >
      {label && (
        <label htmlFor={id} className="mb-2.5 block font-bold text-gray-900 dark:text-white">
          {label}
        </label>
      )}
      <Popover onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline_nohover"
            role="combobox"
            aria-expanded={open}
            aria-label={name}
            className={cn(
              'h-fit w-full justify-between p-4 text-lg font-normal',
              success
                ? 'input-success'
                : error
                  ? 'input-error'
                  : 'border-gray-300 bg-gray-50 text-gray-500 text-opacity-25 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:text-opacity-100',
              'focus:border-blue-500 focus:ring-blue-500',
              'dark:focus:border-blue-500 dark:focus:ring-blue-500'
            )}
            onClick={e => {
              if (readOnly) e.preventDefault()
            }}
            onFocus={onFocus}
            onBlur={onBlur}
          >
            <span className={'text-opacity-[inherit] hover:text-[inherit]'}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronsUpDown className="ml-2 h-5 w-5 shrink-0 text-[inherit] opacity-100" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="h-fit min-w-full p-0" style={{ width }}>
          <Command className="w-full">
            <CommandInput
              placeholder="Search options..."
              className="cmdk-input my-2 h-12 text-lg "
              value={query}
              onValueChange={value => setQuery(!value ? value : value.charAt(0).toUpperCase() + value.slice(1))}
            />
            <CommandEmpty
              onClick={createOption}
              className="flex cursor-pointer items-center justify-start gap-1 px-4 py-1.5 text-lg leading-10"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create <span className="font-semibold">{query}</span>
            </CommandEmpty>
            <CommandGroup className="p-0">
              <CommandList className="max-h-[19rem]">
                {options.map(option => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    onSelect={() => {
                      onChange(option.value)
                      setOpen(false)
                    }}
                    className={`w-full px-4 py-1.5 text-lg leading-10 `}
                    style={
                      {
                        // backgroundColor: value === option.value ? 'rgba(25, 118, 210, 0.08)' : '',
                      }
                    }
                  >
                    {option.label}
                    <Check
                      className={cn(
                        'ml-auto h-4 w-4 text-green-700 dark:text-green-500',
                        value === option.value ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandList>
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default ShadcnSelect
