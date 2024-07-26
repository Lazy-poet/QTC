import { useState } from 'react'
import { useSystemValues } from '../contexts/SharedContext'
import { validateEmail } from '../utils'
import { DATA8_TOKEN } from '../constants'

enum RESULT {
  VALID = 'Valid',
  INVALID = 'Invalid',
  INCONCLUSIVE = 'Inconclusive',
  CATCHALL = 'CatchAll',
  GREYLISTED = 'GreyListed',
}

const updateLocalStorage = (value: Record<string, boolean>) => {
  localStorage.setItem('email_validation', JSON.stringify(value))
}
export const useEmailValidator = () => {
  const { setEmailValidation, emailValidation } = useSystemValues()
  const [lastResult, setLastResult] = useState<{
    email: string
    isValid: boolean
  } | null>(null)

  const ValidateEmail = async (email: string): Promise<boolean> => {
    return new Promise<boolean>(resolve => {
      const storage_data = localStorage.getItem('email_validation')
      if (storage_data) {
        const data = JSON.parse(storage_data) as typeof emailValidation & { email: string }
        if (data.email === email) {
          setEmailValidation(prevState => ({ ...prevState, isValid: data.isValid }))
          setLastResult({ email, isValid: data.isValid })
          resolve(data.isValid)
          return
        }
      }
      setEmailValidation(prev => ({ ...prev, loading: true }))

      if (lastResult?.email === email) {
        setEmailValidation(prev => ({ ...prev, loading: false }))
        resolve(lastResult.isValid)
        return
      }

      if (!validateEmail(email)) {
        setEmailValidation(prev => {
          const val = { ...prev, loading: false, isValid: false }
          updateLocalStorage(val)
          return val
        })
        setLastResult({ email, isValid: false })
        resolve(false)
        return
      }

      fetch('https://webservices.data-8.co.uk/EmailValidation/IsValid.json', {
        method: 'POST',
        headers: {
          Authorization: DATA8_TOKEN,
        },
        body: JSON.stringify({ email, level: 'Address' }),
      })
        .then(res => res.json())
        .then(data => {
          const isValid = data.Result === RESULT.VALID
          setLastResult({ email, isValid })
          setEmailValidation(prev => {
            const val = { ...prev, isValid }
            updateLocalStorage(val)
            return val
          })
          resolve(isValid)
        })
        .catch(() => {
          resolve(false)
        })
        .finally(() => {
          setEmailValidation(prev => ({ ...prev, loading: false }))
          updateLocalStorage({ ...emailValidation, loading: false })
          resolve(emailValidation.isValid)
        })
    })
  }
  return {
    ValidateEmail,
  }
}
