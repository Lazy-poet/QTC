import ClaimPageContent from './ClaimPageContent'
import { ServerPropsInitializer } from '../components/Wrappers/ServerPropsInitializer'
import { getPageProps } from '../actions'
import { ClaimLogicProvider } from '@/contexts/ClaimLogicContext'

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const Page = async ({ searchParams }: Props) => {
  const data = await getPageProps(await searchParams, '/claim')
  return (
    <ServerPropsInitializer initialData={data}>
      <ClaimLogicProvider>
        <ClaimPageContent />
      </ClaimLogicProvider>
    </ServerPropsInitializer>
  )
}

export default Page
