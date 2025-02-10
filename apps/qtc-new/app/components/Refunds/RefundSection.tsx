'use client'
import { useSystemValues } from '@/contexts/ValueContext'
import { REFUND_YEARS, REFUNDS } from '@qtc-repo/common/constants'
import Gallery, { FileObject } from '@qtc-repo/ui/components/FileUploader/Gallery'
import InputHelper from '@qtc-repo/ui/components/Form/InputHelper'
import Select from '@qtc-repo/ui/components/Select/Select'
import { ChangeEvent, useEffect, useState } from 'react'
import { toast } from 'sonner'
import dynamic from 'next/dynamic'
import { DeleteIcon } from '@qtc-repo/ui/components/Icons/Icons'
import useSupabaseClerkClient from '@/hooks/useSupabaseClerkClient'
import Combobox from '@qtc-repo/ui/components/ComboBox/ComboBox'
import TaxDeductionModal from '../Modals/TaxDeductionModal'
import { FileService } from 'lib/FileService'

const CustomCurrencyField = dynamic(() => import('@qtc-repo/ui/components/CurrencyInput/CustomCurrencyField'), {})

const RefundSection = ({ refund, index }: { refund: REFUNDS[number]; index: number }) => {
  const lender = refund.lender

  const { refunds, setRefunds, userData, lendersOptions, setLendersOptions } = useSystemValues()
  const [files, setFiles] = useState<FileObject[]>([])
  const supabaseClerkClient = useSupabaseClerkClient()
  const supabaseClient = supabaseClerkClient?.getClient()
  const fileService = new FileService(supabaseClient!, 'offer-letters')

  useEffect(() => {
    const initializeFiles = async () => {
      const newFiles = await Promise.all(
        (refund.documents || []).map(async documentPath => {
          let existingFile = files.find(file => file.id === documentPath)
          const shouldUpdateFile = !existingFile || (!existingFile.previewURL && !existingFile.uploadPath)
          if (!shouldUpdateFile) return existingFile
          const previewURL = await fileService.constructImageUrl(documentPath)
          return {
            id: documentPath,
            file: null,
            uploading: false,
            uploadPath: documentPath,
            previewURL,
          }
        })
      )
      setFiles(newFiles)
    }

    if (supabaseClient) {
      initializeFiles()
    }
  }, [refund.documents, supabaseClient])

  const handleUploads = async (newFiles: FileObject[]) => {
    const filesMix = [...files, ...newFiles]
    setFiles(filesMix)
    const newDocuments = (
      await Promise.all(
        newFiles.map(async (fileObj, index) => {
          const uploadPath = await handleFileUpload(fileObj, index)
          setFiles(prevFiles =>
            prevFiles.map(f => (f.id === fileObj.id ? { ...f, id: uploadPath, uploading: false } : f))
          )
          return uploadPath
        })
      )
    ).filter(Boolean)
    handleChange('documents', [...(refund.documents || []), ...newDocuments])
  }

  const handleFileUpload = async (file: FileObject, index: number): Promise<string> => {
    try {
      let file_name = file.file?.name.replace('.jpeg', '.jpg') || index
      const uniqueFileName = `${Date.now()}_${file_name}`
      const storagePath = `${userData.email || 'unnamed'}/images/${uniqueFileName}`
      return fileService.uploadFile(file.file!, storagePath)
    } catch (error) {
      console.error('Error uploading file:', error)
      return ''
    }
  }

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

  const handleDelete = async (path: string) => {
    setRefunds(refs =>
      refs.map(ref =>
        ref.id === refund.id ? { ...ref, documents: ref.documents?.filter(doc => !doc.endsWith(path)) } : ref
      )
    )
    await fileService.deleteFile(path)
  }
  return (
    <div className="flex flex-col gap-5" key={lender} id={refund.id}>
      <Combobox
        id={`${refund.id}-lender`}
        name={`${refund.id}-lender`}
        value={lender}
        onChange={val => handleChange('lender', val)}
        error={!refund?.firstEvent?.lender && !lender}
        success={!!lender}
        options={lendersOptions.map(key => ({
          label: key,
          value: key,
        }))}
        onCreate={query => {
          setLendersOptions(prev => [...prev, query])
          handleChange('lender', query)
        }}
        placeholder="Select lender..."
        label={
          <div className={'flex items-end justify-between text-lg'}>
            <span className={'leading-tight'}></span>
            {refunds.length > 1 && <DeleteIcon onClick={removeLender} />}
          </div>
        }
      />
      <Select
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
        defaultOption="Select year..."
      />
      <div className={`grid w-full grid-cols-1 flex-col gap-5 sm:grid-cols-4 sm:flex-row`}>
        <div className="sm:col-span-2">
          <CustomCurrencyField
            name={`${refund.id}-amount`}
            id={`${refund.id}-amount`}
            value={refund?.amount + '' || ''}
            label=""
            currencySymbol="￡"
            placeholder={'Total amount received'}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              handleChange('amount', e.target.value)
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
            label=""
            placeholder={'Tax deduction'}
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
                      Please enter the tax deduction amount. <TaxDeductionModal />
                    </span>
                  </InputHelper>
                )}
                <InputHelper noIcon={!refund?.firstEvent?.tax_deduction && !refund?.tax_deduction}>
                  {(refund?.firstEvent?.tax_deduction || refund?.tax_deduction) && (
                    <span className=" whitespace-pre-line ">
                      We have estimated the amount of tax deducted based on average values. If this amount is incorrect,
                      you can click to update and enter manually. <TaxDeductionModal />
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
