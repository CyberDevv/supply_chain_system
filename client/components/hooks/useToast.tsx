import React from 'react';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import Slide, { SlideProps } from '@mui/material/Slide';

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
   props,
   ref
) {
   return <MuiAlert elevation={6} ref={ref} variant='filled' {...props} />;
});

type TransitionProps = Omit<SlideProps, 'direction'>;

function TransitionLeft(props: TransitionProps) {
   return <Slide {...props} direction='left' />;
}

export const useToast = () => {
   const [open, setOpen] = React.useState(false);
   const [message, setMessage] = React.useState<string>('');
   const [severity, setSeverity] = React.useState<
      'success' | 'info' | 'warning' | 'error' | undefined
   >('success');

   const handleClose = (
      event?: React.SyntheticEvent | Event,
      reason?: string
   ) => {
      if (reason === 'clickaway') {
         return;
      }

      setOpen(false);
   };

   const handleOpen = (
      message: string,
      severity: 'success' | 'info' | 'warning' | 'error' | undefined
   ) => {
      setMessage(message);
      setSeverity(severity);
      setOpen(true);
   };

   const Toast = () => {
      return (
         <div>
            <Snackbar
               anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
               open={open}
               autoHideDuration={6000}
               onClose={handleClose}
               TransitionComponent={TransitionLeft}
            >
               <Alert
                  onClose={handleClose}
                  severity={severity}
                  sx={{ width: '100%' }}
               >
                  {message}
               </Alert>
            </Snackbar>
         </div>
      );
   };

   return { handleOpen, Toast };
};
