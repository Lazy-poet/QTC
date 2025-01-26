import { useEffect } from 'react'
import { useSystemValues } from '@/contexts/ValueContext'
import { SectionIds, STEP, ToastError } from '@qtc-repo/common/constants'
import { toast } from 'sonner'
import { Email, Phone } from '../Contact'
import dynamic from 'next/dynamic'
import { getElementTop, scrollToTop } from '@qtc-repo/common/utils'
import Name from '../Contact/Name'
import PrivacyModal from '../Modals/PrivacyModal'

const Checkbox = dynamic(() => import('@qtc-repo/ui/components/Checkbox/Checkbox'), {})

const Details = ({ offscreen }: { offscreen?: boolean }) => {
  const {
    firstEvents,
    titleRef,
    step,
    detailsChecked: checked,
    setDetailsChecked: setChecked,
    openPdf,
  } = useSystemValues()

  useEffect(() => {
    if (!titleRef.current) return
    if (step === STEP.CONTACT) {
      setTimeout(() => titleRef.current?.classList.add('flash'), 0)
    } else {
      titleRef.current?.classList.remove('flash')
    }
  }, [titleRef, step])

  return (
    <>
      <div className="mb-5 grid gap-5 sm:grid-cols-2">
        <Name />
        <span className="absolute max-h-0 overflow-hidden">
          <Email offscreen={offscreen} />
        </span>
        <Phone offscreen={offscreen} />

        {!offscreen && (
          <div id={SectionIds.CONTACT_CONFIRM} className="mt-5 sm:col-span-2">
            <Checkbox
              id="contact-confirm"
              error={!firstEvents.details && !checked}
              checked={checked}
              onChange={checked => {
                setChecked(checked)
                localStorage.setItem('details_checked', JSON.stringify(checked))
                if (checked) {
                  toast.dismiss(ToastError.DETAILS_CONFIRMATION)
                  scrollToTop(getElementTop('btnNext-' + step))
                }
              }}
              label={
                <>
                  By clicking continue, you confirm that you have read and agree to the{' '}
                  <span className="text-blue-600 underline dark:text-blue-500">
                    <PrivacyModal />
                  </span>
                </>
              }
            />
          </div>
        )}
      </div>
    </>
  )
}

export default Details
