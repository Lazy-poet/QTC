import { ClaimLogicContext } from '@/contexts/ClaimLogicContext'
import { useContext } from 'react'

export const useClaimLogic = () => {
  const context = useContext(ClaimLogicContext)
  if (!context) {
    throw new Error('useClaimLogic must be used within a ClaimLogicProvider')
  }
  return context
}
