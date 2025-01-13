import HomeContent from './components/HomeContent'
import { ServerPropsInitializer } from './components/Wrappers/ServerPropsInitializer'
import { STEP } from '@qtc-repo/common/constants'

type Props = {
  searchParams: Promise<{ [key: string]: string | undefined }>
}
const Page = async ({ searchParams }: Props) => {
  const { sessionToken = '' } = await searchParams
  return (
    <ServerPropsInitializer
      initialData={{
        data: null,
        initStep: STEP.INIT,
        joinedWithQR: false,
        shouldVerifyEmail: false,
        afterSignout: false,
        sessionToken,
        sub: '',
        syncStorage: false,
        init: true,
      }}
    >
      <HomeContent />
    </ServerPropsInitializer>
  )
}

export default Page
