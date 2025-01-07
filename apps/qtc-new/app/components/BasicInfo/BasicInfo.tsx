import Name from '../Contact/Name'
import DOB from './DOB'

const BasicInfo = () => {
  return (
    <div className={'flex w-full flex-col gap-5 sm:col-span-2'}>
      <Name />
      <DOB />
    </div>
  )
}

export default BasicInfo
