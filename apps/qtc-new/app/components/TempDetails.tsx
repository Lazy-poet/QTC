import Address from './steps/Address'

const TempDetails = () => {
  return (
    <div className="absolute max-h-0 overflow-hidden">
      <Address offscreen />
    </div>
  )
}

export default TempDetails
