import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';

export default function SimpleBackdrop({
                                           open = true, onClose = () => {
    }
                                       }: { open?: boolean, onClose?: () => void }) {

    return (
        <div>
            <Backdrop
                sx={{color: '#00a400', zIndex: (theme) => theme.zIndex.drawer + 1}}
                open={open}
                onClick={onClose}
            >
                <CircularProgress color="inherit"/>
            </Backdrop>
        </div>
    );
}
