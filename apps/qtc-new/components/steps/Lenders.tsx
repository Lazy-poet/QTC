import React, { useEffect } from 'react'
import CreatableSelect from '@qtc-repo/ui/components/Select/CreatableSelect'
import { useSystemValues } from '@/contexts/ValueContext'
import { STEP, ToastError } from '@qtc-repo/common/constants'
import { toast } from 'sonner'
import { useThemeContext } from '@qtc-repo/common/contexts/ThemeContext'
import { nanoid } from 'nanoid'

const LENDERS = [
  'Abbey National',
  'Alliance & Leicester',
  'Barclays',
  'Bank of Scotland',
  'Barclaycard',
  'Black Horse',
  'Capital One',
  'Clydesdale Bank',
  'Egg',
  'Halifax',
  'HSBC',
  'Lloyds Bank',
  'M&S',
  'MBNA',
  'Mint',
  'Nationwide',
  'NatWest',
  'Northern Rock',
  'RBS',
  'Santander',
  'The Co-operative',
  'Yorkshire Bank',
]

const Lenders = () => {
  const { lendersData, setLendersData, refunds, setRefunds, setStepValid } = useSystemValues()
  const { theme } = useThemeContext()

  const valid = !!lendersData.selectedLenders.length
  useEffect(() => {
    setStepValid(prev => ({ ...prev, [STEP.LENDERS]: valid }))
    if (valid) {
      toast.dismiss(ToastError.LENDER)
    }
    //eslint-disable-next-line
  }, [valid])

  useEffect(() => {
    if (!lendersData.firstEvent) {
      localStorage.setItem('lenders_data', JSON.stringify(lendersData))
      localStorage.setItem('refunds_data', JSON.stringify(refunds))
    }
  }, [lendersData, refunds])
  const handleChange = (lenders: string[]) => {
    setLendersData({
      firstEvent: false,
      selectedLenders: lenders,
    })

    for (const key in refunds) {
      if (!lenders.includes(key)) {
        delete refunds[key]
      }
    }
    for (const lender of lenders) {
      if (!(lender in refunds) || refunds[lender].length === 0) {
        refunds[lender] = [
          {
            year: '',
            amount: '',
            tax_deduction: '',
            firstEvent: {
              year: true,
              amount: true,
              tax_deduction: true,
            },
            id: `${lender}-${nanoid(12)}`,
          },
        ]
      }
    }

    setRefunds({ ...refunds })
  }

  return (
    <CreatableSelect
      id={'custom-select'}
      theme={theme}
      label=" Select lenders"
      handleFieldError={error => {
        setStepValid(prev => ({
          ...prev,
          [STEP.LENDERS]: !error,
        }))
        if (!error) {
          toast.dismiss(ToastError.LENDER)
        }
      }}
      error={!lendersData.firstEvent && !lendersData.selectedLenders.length}
      success={!!lendersData.selectedLenders.length}
      value={lendersData.selectedLenders.map(lender => ({
        label: lender,
        value: lender,
      }))}
      handleChange={handleChange}
      options={LENDERS.map(lender => ({ value: lender, label: lender }))}
    />
  )
}

export default Lenders
