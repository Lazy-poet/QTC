import { useSystemValues } from '@/contexts/ValueContext'
import { REFUNDS } from '@qtc-repo/common/constants'
import Gallery, { FileObject } from '@qtc-repo/ui/components/FileUploader/Gallery'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import MuiSelect from '@qtc-repo/ui/components/Select/MuiSelect'
import { ChangeEvent, useEffect, useState } from 'react'
import { toast } from 'sonner'

import dynamic from 'next/dynamic'
import { calculateTaxDeduction } from '@qtc-repo/common/utils'

const CustomCurrencyField = dynamic(() => import('@qtc-repo/ui/components/CurrencyInput/CustomCurrencyField'), {})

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

const RefundSection = ({
  refund,
  index,
  setShowModal,
}: {
  refund: REFUNDS[number]
  index: number
  setShowModal: (v: boolean) => void
}) => {
  const lender = refund.lender
  const { refunds, setRefunds, userData, linkCode, firstEvents } = useSystemValues()
  const [files, setFiles] = useState<FileObject[]>(
    (refund.documents || []).map(url => ({ id: '', file: null, uploading: false, uploadURL: url, previewURL: url }))
  )

  useEffect(() => {
    let result: FileObject[] = []

    refund.documents?.forEach((docUrl, index) => {
      const file = files.find(doc => doc.uploadURL === docUrl)
      result.push(file || { id: docUrl, file: null, uploading: false, uploadURL: docUrl, previewURL: docUrl })
    })
    setFiles(result)
  }, [refund.documents])

  const deleteFileFromStorage = async (url: string) => {
    const path = decodeURIComponent(url).split('offer-letters/').reverse()[0]
    const storage = (await import('@qtc-repo/common/client')).default.storage
    await storage.from('offer-letters').remove([path])
  }
  const handleUploads = async (newFiles: FileObject[]) => {
    const filesMix = [...files, ...newFiles]
    setFiles(filesMix)
    const documents = await Promise.all(
      filesMix.map(async (fileObj, index) => {
        const uploadURL = fileObj.uploadURL || (await handleFileUpload(fileObj, index))
        setFiles(prevFiles => prevFiles.map(f => (f.id === fileObj.id ? { ...f, uploadURL, uploading: false } : f)))
        return uploadURL
      })
    )
    handleChange('documents', documents)
  }
  const handleFileUpload = async (file: FileObject, index: number): Promise<string> => {
    try {
      const storage = (await import('@qtc-repo/common/client')).default.storage
      let file_name = file.file?.name.replace('.jpeg', '.jpg') || index

      const uniqueFileName = `${Date.now()}_${file_name}`
      const storagePath = `${userData.email || 'unnamed'}/images/${uniqueFileName}`
      const { data, error } = await storage.from('offer-letters').upload(storagePath, file.file!, {
        cacheControl: '3600',
        upsert: false,
      })

      if (error) {
        throw error
      }
      const { data: publicUrlData } = storage.from('offer-letters').getPublicUrl(storagePath)
      return publicUrlData.publicUrl
    } catch (error) {
      console.error('Error uploading file:', error)
      return ''
    }
  }

  const REFUND_YEARS = [
    'Before 5 April 2021',
    '6 April 2021 to 5 April 2022',
    '6 April 2022 to 5 April 2023',
    '6 April 2023 to 5 April 2024',
    '6 April 2024 to 5 April 2025',
  ]
  const refundYear = REFUND_YEARS.includes(refund?.year) ? refund.year : ''

  const removeLender = () => {
    setRefunds(refunds.filter((r, idx) => refund.id !== r.id))
    toast.dismiss(`${refund.id}-refund-lender-toast`)
    toast.dismiss(`${refund.id}-refund-tax-toast`)
    toast.dismiss(`${refund.id}-refund-amount-toast`)
    toast.dismiss(`${refund.id}-refund-year-toast`)
    toast.dismiss(`${lender}-refund-documents-toast`)
  }

  const sortRefunds = (refunds: REFUNDS) => {
    return refunds
  }

  const handleChange = (
    field: 'lender' | 'year' | 'amount' | 'tax_deduction' | 'documents',
    value: string | string[]
  ) => {
    setRefunds(prev =>
      sortRefunds(
        prev.map((lendr, idx) =>
          idx === index
            ? {
                ...lendr,
                [field]: value,
                firstEvent: {
                  ...lendr.firstEvent,
                  [field]: false,
                },
              }
            : lendr
        )
      )
    )
  }

  const handleDelete = async (url: string) => {
    setRefunds(refs =>
      refs.map(ref => (ref.id === refund.id ? { ...ref, documents: ref.documents?.filter(doc => doc !== url) } : ref))
    )
    await deleteFileFromStorage(url)
  }

  return (
    <div className="flex flex-col gap-5" key={lender} id={refund.id}>
      <MuiSelect
        id={`${refund.id}-lender`}
        name={`${refund.id}-lender`}
        value={lender}
        onChange={e => handleChange('lender', e.target.value)}
        error={!refund?.firstEvent?.lender && !lender}
        success={!!lender}
        options={LENDERS.map(key => ({
          label: key,
          value: key,
        }))}
        label={
          <div className={'flex items-end justify-between text-lg'}>
            <span className={'leading-tight'}>Select Lender</span>
            {refunds.length > 1 && (
              <span className="text-red-800 dark:text-red-300">
                <span
                  role="button"
                  className={`inline-flex  h-5 w-5 items-center justify-center rounded-full bg-red-300 hover:bg-[#FFBDAD] hover:bg-red-200 hover:text-[#DE350B] hover:text-red-900 dark:bg-gray-800 dark:hover:bg-red-600 dark:hover:text-red-300`}
                  onClick={removeLender}
                >
                  <svg height="14" width="14" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                    <path
                      fill={'currentColor'}
                      d="M14.348 14.849c-0.469 0.469-1.229 0.469-1.697 0l-2.651-3.030-2.651 3.029c-0.469 0.469-1.229 0.469-1.697 0-0.469-0.469-0.469-1.229 0-1.697l2.758-3.15-2.759-3.152c-0.469-0.469-0.469-1.228 0-1.697s1.228-0.469 1.697 0l2.652 3.031 2.651-3.031c0.469-0.469 1.228-0.469 1.697 0s0.469 1.229 0 1.697l-2.758 3.152 2.758 3.15c0.469 0.469 0.469 1.229 0 1.698z"
                    ></path>
                  </svg>
                </span>
              </span>
            )}
          </div>
        }
      />
      <MuiSelect
        id={`${refund.id}-year`}
        name={`${refund.id}-year`}
        value={refundYear}
        onChange={e => handleChange('year', e.target.value)}
        error={!refund?.firstEvent?.year && !refundYear}
        success={!!refundYear}
        options={REFUND_YEARS.map(key => ({
          label: key,
          value: key,
        }))}
        label={
          <div className={'flex items-end justify-between text-lg'}>
            <span className={'leading-tight'}>Select year</span>
          </div>
        }
      />
      <div className={`grid w-full grid-cols-1 flex-col gap-5 sm:grid-cols-4 sm:flex-row`}>
        <div className="sm:col-span-2">
          <CustomCurrencyField
            name={`${refund.id}-amount`}
            id={`${refund.id}-amount`}
            value={refund?.amount + '' || ''}
            label="Total amount received"
            currencySymbol="￡"
            placeholder={' '}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              handleChange('amount', e.target.value)
              if (Number(e.target.value.replace(',', '')) > 0) {
                handleChange('tax_deduction', calculateTaxDeduction(e.target.value))
              } else {
                handleChange('tax_deduction', '')
                setRefunds(prev =>
                  prev.map((lendr, idx) =>
                    idx === index
                      ? {
                          ...lendr,
                          firstEvent: {
                            ...lendr.firstEvent,
                            tax_deduction: true,
                          },
                        }
                      : lendr
                  )
                )
              }
            }}
            success={!!refund?.amount && Number(refund.amount.replace(/,/g, '')) > 0}
            error={!(!!refund?.amount && Number(refund.amount.replace(/,/g, '')) > 0) && !refund?.firstEvent?.amount}
            helper={
              !refund?.firstEvent?.amount && !refund?.amount ? (
                <InputHelper text="Please enter the total PPI refund amount." error />
              ) : null
            }
          />
        </div>

        <div className="sm:col-span-2">
          <CustomCurrencyField
            name={`${refund.id}-tax`}
            id={`${refund.id}-tax`}
            value={refund?.tax_deduction + '' || ''}
            label="Tax deduction"
            placeholder={' '}
            currencySymbol="￡"
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('tax_deduction', e.target.value)}
            success={!!refund?.tax_deduction && Number(refund.tax_deduction.replace(/,/g, '')) > 0}
            error={
              !(!!refund?.tax_deduction && Number(refund.tax_deduction.replace(/,/g, '')) > 0) &&
              !refund?.firstEvent?.tax_deduction
            }
            helper={
              <>
                {!(refund?.firstEvent?.tax_deduction || refund?.tax_deduction) && (
                  <InputHelper error={!refund?.firstEvent?.tax_deduction && !refund?.tax_deduction}>
                    <span>
                      Please enter the tax deduction amount.{' '}
                      <LinkText text={'Tell me more'} onClick={() => setShowModal(true)} />
                    </span>
                  </InputHelper>
                )}
                <InputHelper noIcon={!refund?.firstEvent?.tax_deduction && !refund?.tax_deduction}>
                  {(refund?.firstEvent?.tax_deduction || refund?.tax_deduction) && (
                    <span className=" whitespace-pre-line ">
                      We have estimated the amount of tax deducted based on average values. If this amount is incorrect,
                      you can click to update and enter manually.{' '}
                      <LinkText text={'Tell me more'} onClick={() => setShowModal(true)} />
                    </span>
                  )}
                </InputHelper>
              </>
            }
          />
        </div>
      </div>

      <div className={`w-full`}>
        <p
          className={`mb-2 inline-block text-lg font-bold ${!refund?.firstEvent?.documents && !refund.documents?.length ? 'text-red-600 dark:text-red-500' : 'text-gray-900 dark:text-white'}`}
        >
          Upload Offer Letter(s)
        </p>
        <Gallery
          files={files}
          handleUploads={handleUploads}
          onFileDelete={handleDelete}
          error={!refund.firstEvent?.documents && !refund.documents?.length}
          id={refund.id}
        />
      </div>
    </div>
  )
}

export default RefundSection
