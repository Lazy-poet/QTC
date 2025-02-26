'use client'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'

export default function SimpleBackdrop({
  open = true,
  onClose = () => {},
  helper,
}: {
  open?: boolean
  onClose?: () => void
  helper?: string
}) {
  return (
    <div>
      <Backdrop
        sx={{ display: 'flex', flexFlow: 'column', gap: 3, color: '#00a400', zIndex: theme => theme.zIndex.drawer + 1 }}
        open={open}
        onClick={onClose}
      >
        <CircularProgress color="inherit" />
        {helper && <h2 className="text-center text-xl font-semibold text-gray-700 dark:text-gray-200">{helper}</h2>}
      </Backdrop>
    </div>
  )
}
