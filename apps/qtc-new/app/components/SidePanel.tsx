import LinkText from '@qtc-repo/ui/components/LinkText/LinkText'
import QrCode from '@qtc-repo/ui/components/QrCode/QrCode'

const SidePanel = () => {
  return (
    <div
      style={{
        paddingTop: 40,
        transition: 'padding .3s ease',
      }}
      className={`side-panel right-0 top-0 hidden h-screen w-[28rem] bg-blue-600 p-4  lg:block`}
    />
  )
}

export default SidePanel
