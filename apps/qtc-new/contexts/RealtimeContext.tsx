import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useCallback,
  useContext,
  useRef,
  useState,
  FC,
} from 'react'
import { useSystemValues } from './ValueContext'
import { debounce, isEqual } from 'lodash'
import { clickDomBtn, normalizeAmount, toast } from '@qtc-repo/common/utils'
import { REFUNDS, ToastError } from '@qtc-repo/common/constants'
import { RealtimeChannel, REALTIME_CHANNEL_STATES } from '@supabase/supabase-js'
import useSupabaseClerkClient from '../hooks/useSupabaseClerkClient'
import { useUser } from '@clerk/nextjs'

export interface RealtimeContextType {
  channel: RealtimeChannel | null
  receivedData: any
  sendData: (type: RealtimeDataType, data: any) => void
  joinRoom: () => void
  onQRScanned: VoidFunction
  clickButton: (id: string) => void
  isEmitting: boolean
  setIsEmitting: Dispatch<SetStateAction<boolean>>
  removeChannel: VoidFunction
}

export enum RealtimeDataType {
  REFUNDS,
  REFUNDS_CHECKBOX,
}

export const RealtimeContext = createContext<RealtimeContextType | undefined>(undefined)

export const RealtimeProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { linkCode, setRefunds, setPayoutDone, refunds, pageProps, userEmail } = useSystemValues()
  const [isEmitting, setIsEmitting] = useState(false)
  const refundsRef = useRef(refunds)
  const [channel, setChannel] = useState<RealtimeChannel | null>(null)
  const { user, isLoaded } = useUser()
  let supabase = useSupabaseClerkClient()!
  const sessionId = supabase && user && isLoaded ? userEmail : ''
  const removeChannel = () => {
    if (
      channel &&
      (channel.state === REALTIME_CHANNEL_STATES.joined || channel.state === REALTIME_CHANNEL_STATES.joining)
    ) {
      supabase.removeChannel(channel)
    }
  }
  const joinRoom = useCallback(() => {
    if (sessionId) {
      console.log('JOINING ROOOOOM')
      const ch = supabase
        .channel(sessionId, {
          config: {
            broadcast: { ack: true, self: false },
          },
        })
        .on(
          'broadcast',
          { event: 'form-updated' },
          ({
            payload,
          }: {
            payload: {
              dataType: RealtimeDataType
              data: boolean | REFUNDS
            }
          }) => {
            console.log('BROADCASTING FORM UPDATE')
            setIsEmitting(true)
            if (payload.dataType === RealtimeDataType.REFUNDS) {
              const normalizedData = normalizeRefundsAmount(payload.data as REFUNDS)
              const normalizedRefunds = normalizeRefundsAmount(refundsRef.current)
              if (!isEqual(normalizedData, normalizedRefunds)) {
                setRefunds([...normalizedData])
              }
            } else if (payload.dataType === RealtimeDataType.REFUNDS_CHECKBOX) {
              setPayoutDone(payload.data === true)
              setIsEmitting(false)
            }
          }
        )
        .on('broadcast', { event: 'btn-clicked' }, ({ payload }: { payload: { id: string } }) => {
          if (!isEmitting) {
            clickDomBtn(payload.id)
          }
        })
        .on('broadcast', { event: 'qr-scanned' }, () => {
          if (!pageProps.joinedWithQR) {
            toast(ToastError.CUSTOM, 'You can now continue on your phone', 'qr-scanned', 'info', {
              duration: 3000,
            })
          }
        })
        .subscribe()
      setChannel(ch)
    }
  }, [isEmitting, supabase, sessionId])

  const sendData = useCallback(
    debounce(async (dataType: RealtimeDataType, data: any) => {
      if (sessionId) {
        console.log('sending dataaa')
        await supabase.channel(sessionId).send({
          type: 'broadcast',
          event: 'form-updated',
          payload: { dataType, data },
        })
        setIsEmitting(false)
      }
    }, 300),
    [sessionId]
  )

  const onQRScanned = useCallback(() => {
    if (sessionId) {
      supabase.channel(sessionId).send({
        type: 'broadcast',
        event: 'qr-scanned',
        payload: {},
      })
    }
  }, [sessionId])

  const clickButton = useCallback(
    (id: string) => {
      if (linkCode) {
        setIsEmitting(true)
        supabase.channel(linkCode).send({
          type: 'broadcast',
          event: 'btn-clicked',
          payload: { id },
        })
      }
    },
    [linkCode]
  )

  const normalizeRefundsAmount = (refunds: REFUNDS = []) =>
    refunds.map(refund => ({
      ...refund,
      amount: refund.amount ? normalizeAmount(refund.amount) : refund.amount,
      tax_deduction: refund.tax_deduction ? normalizeAmount(refund.tax_deduction) : refund.tax_deduction,
    }))
  return (
    <RealtimeContext.Provider
      value={{
        channel,
        receivedData: null,
        sendData,
        joinRoom,
        clickButton,
        isEmitting,
        setIsEmitting,
        onQRScanned,
        removeChannel,
      }}
    >
      {children}
    </RealtimeContext.Provider>
  )
}

// Custom hook to use the RealtimeContext
export const useRealtimeContext = () => {
  const context = useContext(RealtimeContext)
  if (!context) {
    throw new Error('useRealtimeContext must be used within a SocketProvider')
  }
  return context
}
