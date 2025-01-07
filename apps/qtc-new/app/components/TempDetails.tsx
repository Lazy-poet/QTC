import Contact from './steps/Contact'
import Address from './steps/Address'

const TempDetails = () => {
  return (
    <div className="absolute max-h-0 overflow-hidden">
      <Contact offscreen />
      <Address offscreen />
    </div>
  )
}

export default TempDetails
