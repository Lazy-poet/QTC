import { SignIn } from '@clerk/nextjs'
type Props = {}

const Signin = (props: Props) => {
  return (
    <div className="flex items-center justify-center">
      <SignIn path="sign-in" />
    </div>
  )
}

export default Signin
