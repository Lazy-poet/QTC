import { ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { THEME } from '@qtc-repo/common/contexts/ThemeContext'
import { Button } from '../Button'
import { debounce } from 'lodash'

type Props = {
  /**
   * signature box's label
   */
  label: string
  /**
   * boolean indicating if box should be displayed in `success` state
   */
  success: boolean
  /**
   * boolean indicating if box should be displayed in `error` state
   */
  error: boolean
  /**
   * preferred theme (dark | light)
   */
  theme: THEME
  /**
   * function called on change of signature
   * @param data string representing current signature data
   */
  onChange: (data: string) => void
  /**
   * state value bound to signature data
   */
  value: string
  /**
   * name of user to be displayed below signature
   */
  username: string
  /**
   * helper text shown below signature
   */
  helper: ReactNode
}
const SignatureBox = (props: Props) => {
  const canvasRef = useRef<SignatureCanvas>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 200 })

  useEffect(() => {
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.offsetWidth,
        height: window.innerWidth < 768 ? 200 : 220,
      })
    }

    const resizeObserver = new ResizeObserver(entries => {
      const { width } = entries[0].contentRect
      setDimensions(prev => ({
        ...prev,
        width,
      }))
    })

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }

    return () => resizeObserver.disconnect()
  }, [])

  const clear = () => {
    if (!props.value || !canvasRef.current) return
    canvasRef.current.clear()
    props.onChange('')
  }

  const trim = () => {
    if (!canvasRef.current) return
    let dataUrl = canvasRef.current.toDataURL('image/png')
    props.onChange(dataUrl)
  }

  const convertToGrayScaleOrBlack = async (dataUrl: string, convertTo: 'gray' | 'black'): Promise<string> => {
    return new Promise(resolve => {
      const img = new Image()
      img.src = dataUrl
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height

        const ctx = canvas.getContext('2d')
        ctx!.filter =
          convertTo === 'gray'
            ? 'grayscale(100%) contrast(0%) brightness(100%)'
            : 'grayscale(100%) invert(100%) brightness(0%)'
        ctx!.drawImage(img, 0, 0)
        const url = canvas.toDataURL('image/png')
        resolve(url)
      }
    })
  }

  const init_signature_loaded = useRef(false)

  const loadSignature = useCallback(async () => {
    if (!props.value || !canvasRef.current) return

    try {
      const conversionType = props.theme === THEME.DARK ? 'gray' : 'black'
      const processedDataUrl = await convertToGrayScaleOrBlack(props.value, conversionType)
      canvasRef.current.fromDataURL(processedDataUrl, { ratio: 1 })
      if (!init_signature_loaded.current) init_signature_loaded.current = true
    } catch (_) {}
  }, [props.value, canvasRef.current])

  useEffect(() => {
    loadSignature()
  }, [props.value, props.theme, canvasRef.current])

  useEffect(() => {
    const debouncedSignatureReload = debounce(() => {
      if (init_signature_loaded.current && canvasRef.current) {
        canvasRef.current!.clear()
        loadSignature()
      }
    }, 500)

    debouncedSignatureReload()

    return () => debouncedSignatureReload.cancel()
  }, [dimensions])

  return (
    <div className={`form-group mt-6 ${props.success ? 'success' : props.error ? 'error' : ''}`}>
      <label htmlFor="first-name" className="mb-2 block text-lg font-bold text-gray-900 dark:text-white">
        {props.label}
      </label>
      <div className="w-full rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-600 dark:bg-gray-700">
        <div
          ref={containerRef}
          className={` rounded-t-lg dark:bg-gray-800  ${props.error ? 'bg-red-50' : 'bg-[#F9FAFB]'} relative`}
        >
          <div
            className={`pointer-events-none absolute bottom-1/4 left-1/2 h-[1px] w-11/12 -translate-x-1/2 -translate-y-1/2 transform rounded-lg bg-gray-700 dark:bg-gray-400`}
          />
          {/* @ts-expect-error Server Component */}
          <SignatureCanvas
            ref={canvasRef}
            canvasProps={{
              ...dimensions,
              style: dimensions,
            }}
            {...(props.theme === THEME.DARK && { penColor: 'gray' })}
            onEnd={() => trim()}
            clearOnResize={false}
          />
        </div>

        <div className="flex items-center justify-between gap-2 border-t px-3 py-2 dark:border-gray-600">
          <p className="truncate text-gray-900 dark:text-gray-400">
            <strong>Name:</strong> {props.username}
          </p>
          <Button
            onClick={e => {
              e.preventDefault()
              clear()
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="icon icon-tabler icon-tabler-backspace"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              strokeWidth="1"
              stroke="currentColor"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <path d="M20 6a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-11l-5 -5a1.5 1.5 0 0 1 0 -2l5 -5z"></path>
              <path d="M12 10l4 4m0 -4l-4 4"></path>
            </svg>
            Clear
          </Button>
        </div>
      </div>
      {props.helper}
    </div>
  )
}

export default SignatureBox
