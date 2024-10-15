import QRCode from 'react-qr-code'

const QrCode = ({ value }: { value: string }) => {
  return (
    <div className="m-auto h-auto w-auto  max-w-60 bg-gray-300 p-3 dark:bg-white">
      <QRCode size={120} fgColor="#111827" value={value} viewBox={`0 0 120 120`} />
    </div>
  )
}

export default QrCode
