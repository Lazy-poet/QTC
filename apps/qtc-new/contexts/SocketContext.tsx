import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  FC,
} from 'react'
import { io, Socket } from 'socket.io-client'
import { useSystemValues } from './ValueContext'
import { debounce, isEqual } from 'lodash'
import { clickDomBtn, normalizeAmount, toast } from '@qtc-repo/common/utils'
import { REFUNDS, STEP, ToastError } from '@qtc-repo/common/constants'
import { useRouter } from 'next/router'

interface SocketContextType {
  socket: Socket | null
  receivedData: any
  sendData: (type: SocketDataType, data: any) => void
  joinRoom: (sessionId: string) => void
  onQRScanned: VoidFunction
  verifyEmail: VoidFunction
  clickButton: (id: string) => void
  isEmitting: boolean
  setIsEmitting: Dispatch<SetStateAction<boolean>>
}

export enum SocketDataType {
  REFUNDS,
  REFUNDS_CHECKBOX,
}

const SocketContext = createContext<SocketContextType | undefined>(undefined)

export const SocketProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null)
  const { linkCode, setRefunds, setPayoutDone, payoutDone, refunds, step, pageProps } = useSystemValues()
  const [isEmitting, setIsEmitting] = useState(false)
  const refundsRef = useRef(refunds)
  const router = useRouter()

  // Keep track of page visibility for idle detection
  const pageVisibleRef = useRef(true)

  useEffect(() => {
    const handleVisibilityChange = () => {
      pageVisibleRef.current = !document.hidden
      if (!document.hidden && socket && !socket.connected) {
        socket.connect()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [socket])

  const connectSocket = useCallback(() => {
    fetch('/api/socket')
    const newSocket = io({
      path: '/api/socket',
      query: { sessionId: linkCode },
      transports: ['websocket'],
      secure: process.env.NODE_ENV === 'production',
    })

    newSocket.on('connect', () => {
      console.log('Connected to server')
    })

    newSocket.on('disconnect', reason => {
      console.log('Disconnected:', reason)
      if (reason === 'io server disconnect') {
        newSocket.connect() // Try to reconnect immediately
      }
    })

    setSocket(newSocket)
  }, [linkCode])

  useEffect(() => {
    if (linkCode) {
      try {
        connectSocket()
      } catch (error) {
        console.log('error connecxting socket', error)
      }
    }

    return () => {
      socket?.disconnect()
    }
  }, [connectSocket, linkCode])

  // Heartbeat mechanism
  useEffect(() => {
    if (socket && linkCode) {
      const sendHeartbeat = () => {
        if (socket.connected && !isEmitting) {
          socket.emit('heartbeat', linkCode)
        }
      }

      const interval = setInterval(sendHeartbeat, 15000) // Send heartbeat every 15 seconds

      socket.on('heartbeat', () => {
        process.env.NODE_ENV === 'development' && console.log('HEARTBEAT CHECK ALL GOOD')
        setIsEmitting(false)
      })

      return () => {
        clearInterval(interval)
        socket.off('heartbeat')
      }
    }
  }, [socket, linkCode])

  // Listen to incoming socket events and update the state
  useEffect(() => {
    if (socket) {
      socket.on('form-updated', (type, data) => {
        setIsEmitting(true)
        if (type === SocketDataType.REFUNDS) {
          const normalizedData = normalizeRefundsAmount(data)
          const normalizedRefunds = normalizeRefundsAmount(refundsRef.current)
          if (!isEqual(normalizedData, normalizedRefunds)) {
            setRefunds([...normalizedData])
          }
        } else if (type === SocketDataType.REFUNDS_CHECKBOX) {
          setPayoutDone(data === true)
          setIsEmitting(false)
        }
      })

      socket.on('qr-scanned', () => {
        if (pageProps.joinedWithQR) return
        toast(ToastError.CUSTOM, 'You can now continue on your phone', 'qr-scanned', 'info', {
          duration: 3000,
        })
        socket.emit('update-form', linkCode, SocketDataType.REFUNDS, refunds)
        socket.emit('update-form', linkCode, SocketDataType.REFUNDS_CHECKBOX, payoutDone)
      })
      socket.on('email-verified', code => {
        setIsEmitting(false)
        toast(ToastError.CUSTOM, 'Email verification successful', 'email-verification-toast', 'success', {
          duration: 3000,
        })
        if (step !== STEP.EMAIL_VERIFICATION) return
        // EMIT AN EVENT TO INITIATING CLIENT TO UPDATE URL
        console.log('RECEIVED REQUEST TO REDIRECT FROM VERIFICATION PAGE')
        const query = { ...router.query }
        setTimeout(() => {
          router.push({ pathname: '/claim', query: { ...query, c: code } })
        }, 200)
      })

      socket.on('btn-clicked', id => {
        if (!isEmitting) {
          clickDomBtn(id)
        }
      })

      return () => {
        socket.off('form-updated')
        socket.off('btn-clicked')
        socket.off('qr-scanned')
        socket.off('email-verified')
      }
    }
  }, [socket, isEmitting])

  const joinRoom = useCallback(
    (sessionId: string) => {
      if (socket && sessionId) {
        socket.emit('join-session', sessionId)
      }
    },
    [socket]
  )

  // Debounced function for sending data
  const sendData = useCallback(
    debounce((type: SocketDataType, data: any) => {
      if (socket && linkCode) {
        socket.emit('update-form', linkCode, type, data)
      }
    }, 300),
    [socket, linkCode]
  )

  const onQRScanned = useCallback(() => {
    if (socket && linkCode) {
      socket.emit('qr-scan', linkCode)
    }
  }, [socket, linkCode])

  const clickButton = useCallback(
    (id: string) => {
      if (socket && linkCode) {
        setIsEmitting(true)
        socket.emit('btn-click', linkCode, id)
      }
    },
    [socket, linkCode]
  )

  const verifyEmail = useCallback(() => {
    if (socket && linkCode) {
      setIsEmitting(true)
      socket.emit('verify-email', linkCode)
    }
  }, [socket, linkCode])

  const normalizeRefundsAmount = (refunds: REFUNDS = []) =>
    refunds.map(refund => ({
      ...refund,
      amount: refund.amount ? normalizeAmount(refund.amount) : refund.amount,
      tax_deduction: refund.tax_deduction ? normalizeAmount(refund.tax_deduction) : refund.tax_deduction,
    }))

  return (
    <SocketContext.Provider
      value={{
        socket,
        receivedData: null,
        sendData,
        joinRoom,
        clickButton,
        isEmitting,
        setIsEmitting,
        onQRScanned,
        verifyEmail,
      }}
    >
      {children}
    </SocketContext.Provider>
  )
}

// Custom hook to use the SocketContext
export const useSocketContext = () => {
  const context = useContext(SocketContext)
  if (!context) {
    throw new Error('useSocketContext must be used within a SocketProvider')
  }
  return context
}
