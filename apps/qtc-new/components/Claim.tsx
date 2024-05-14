import SidePanel from '@/components/SidePanel'
import { useSystemValues } from '@/contexts/ValueContext'
import PageShellForm from '@qtc-repo/ui/components/PageShell/PageShellForm'

export const calculateOurFee = (value: number) => {
  let feePercentage = 48
  return +((value / 100) * feePercentage).toFixed(2)
}

const Claim = () => {
  const { claimValue, step } = useSystemValues()
  return (
    <section>
      <div className="max-w-screen-xl justify-start lg:flex">
        <div className="mx-auto flex items-start px-4 sm:px-8 lg:w-[45rem] xl:px-0">
          <PageShellForm />
        </div>
        <div className="hidden w-full max-w-md p-12 lg:block lg:h-auto" />

        <div className="z-10">
          <SidePanel amount={claimValue} step={step} />
        </div>
      </div>
    </section>
  )
}

export default Claim
