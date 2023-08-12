import { Input } from '@/components/Input';
import TravelHistory from '@/components/TravelHistory';
import { useToast } from '@/components/hooks/useToast';
import Layout from '@/components/layout';
import { LoadingButton } from '@mui/lab';
import { Box, Button, Divider, Step, StepLabel, Stepper } from '@mui/material';
import Modal from '@mui/material/Modal';
import StepConnector, {
   stepConnectorClasses,
} from '@mui/material/StepConnector';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import moment from 'moment';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';

interface TabPanelProps {
   children?: React.ReactNode;
   index: number;
   value: number;
}

function CustomTabPanel(props: TabPanelProps) {
   const { children, value, index, ...other } = props;

   return (
      <div
         role='tabpanel'
         hidden={value !== index}
         id={`simple-tabpanel-${index}`}
         aria-labelledby={`simple-tab-${index}`}
         {...other}
      >
         {value === index && (
            <Box sx={{ p: 3 }}>
               <>{children}</>
            </Box>
         )}
      </div>
   );
}

const QontoConnector = styled(StepConnector)(({ theme }) => ({
   [`&.${stepConnectorClasses.alternativeLabel}`]: {
      top: 10,
      left: 'calc(-50% + 16px)',
      right: 'calc(50% + 16px)',
   },
   [`&.${stepConnectorClasses.active}`]: {
      [`& .${stepConnectorClasses.line}`]: {
         borderColor: 'rgb(167 139 250)',
      },
   },
   [`&.${stepConnectorClasses.completed}`]: {
      [`& .${stepConnectorClasses.line}`]: {
         borderColor: 'rgb(167 139 250)',
      },
   },
   [`& .${stepConnectorClasses.line}`]: {
      borderTopWidth: 3,
      borderRadius: 1,
   },
}));

export default function Home() {
   const [value, setValue] = React.useState(0);
   const [open, setOpen] = React.useState(true);
   const [orderId, setOrderId] = React.useState('');
   const [orderDetails, setOrderDetails] = React.useState<any[]>([]);
   const [orderDetails2, setOrderDetails2] = React.useState<any[]>([]);
   const [isLoading, setIsLoading] = React.useState(false);
   const [currentUser, setCurrentUser] = React.useState();

   // get currentuser from localstorage
   React.useEffect(() => {
      const user = localStorage.getItem('userDetails');
      setCurrentUser(JSON.parse(user));
   }, []);

   const router = useRouter();

   const { handleOpen, Toast } = useToast();

   const { id } = router.query;

   React.useEffect(() => {
      if (id) {
         setOrderId(id);
      }
   }, [id]);

   React.useEffect(() => {
      if (!orderId) {
         setOpen(true);
      }
   }, []);

   const handleClickOpen = () => {
      setOpen(true);
   };

   const handleClose = () => {
      orderDetails.length > 0 && setOpen(false);
   };

   const handleChange = (event: React.SyntheticEvent, newValue: number) => {
      setValue(newValue);
   };

   const steps = orderDetails
      ? orderDetails?.map((order) => {
           return {
              label: order?.status,
              date: moment(order?.timestamps).format('LL'),
           };
        })
      : [];

   const handleGetTrackingDetials = () => {
      setIsLoading(true);

      axios
         .post('/api/order/getTrackingDetails', { orderId })
         .then((res) => {
            console.log('res?.data >>>>', res?.data);

            // check if res?.data has value
            if (res?.data?.length > 0) {
               axios
                  .post('/api/order/getOrder', { orderId })
                  .then((res) => {
                     setIsLoading(false);

                     setOrderDetails2(res?.data);
                     setOpen(false);
                  })
                  .catch((err) => {
                     setIsLoading(false);
                     handleOpen(err.response?.error?.msg, 'error');
                     console.log('errr >>>', err.response);
                  });
               setOrderDetails(res?.data);
            } else {
               handleOpen('Order has no tracking', 'info');
               setIsLoading(false);
            }
         })
         .catch((err) => {
            setIsLoading(false);
            console.log('errr >>>', err.response);
            handleOpen(err.response?.error?.msg, 'error');
         });
   };

   return (
      <Layout title='Tracking'>
         <Toast />
         <section>
            <h1 className='text-2xl font-bold tracking-wider'>
               Track your Package
            </h1>

            <div className='mt-8 between'>
               <h4 className=''>Package #{orderId}</h4>
               <Button
                  className='text-base normal-case text-violet-400'
                  variant='text'
                  onClick={handleClickOpen}
               >
                  Track another Package
               </Button>
            </div>

            <div className='mt-4 space-y-2 text-center'>
               <h2 className='text-3xl font-bold'>
                  {
                     // get the status of the last object in the orderDetails array
                     orderDetails[orderDetails.length - 1]?.status
                  }
               </h2>
               <p className='tracking-wide'>
                  Status: {orderDetails2?.orderStatus}
               </p>
               <p className='tracking-wide'>
                  Payment Method: {orderDetails2?.paymentMethod}
               </p>
            </div>

            <Stepper
               activeStep={orderDetails?.length}
               alternativeLabel
               className='my-10'
               connector={<QontoConnector />}
               sx={{
                  '& .MuiSvgIcon-root.MuiStepIcon-root.Mui-completed': {
                     color: 'rgb(167 139 250)',
                  },
                  '& .MuiSvgIcon-root.MuiStepIcon-root.Mui-active': {
                     color: 'transparent',
                     border: '1px solid rgb(167 139 250)',
                     borderRadius: '9999px',
                  },
                  '& .MuiSvgIcon-root.MuiStepIcon-root.Mui-active > .MuiStepIcon-text':
                     {
                        fill: 'rgb(167 139 250)',
                     },
               }}
            >
               {steps.map((step) => (
                  <Step key={step.label}>
                     <StepLabel>
                        <h6>{step.label}</h6>
                        <p>{step.date}</p>
                     </StepLabel>
                  </Step>
               ))}
            </Stepper>

            <div className='px-10 between'>
               <div className='text-center'>
                  <h5 className='text-sm'>From</h5>
                  <h5 className='font-medium'>
                     {orderDetails2?.originAddress}
                  </h5>
               </div>
               <div className='text-center'>
                  <h5 className='text-sm'>To</h5>
                  <h5 className='font-medium'>
                     {orderDetails2?.shippingAddress}
                  </h5>
               </div>
            </div>

            <Box className='mt-10'>
               <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                  <Tabs
                     value={value}
                     onChange={handleChange}
                     sx={{
                        '& .Mui-selected': {
                           color: 'rgb(167 139 250) !important',
                        },
                        '& .MuiTab-root': {
                           minWidth: 'unset',
                           paddingY: '0',
                        },
                        '& .MuiTabs-indicator ': {
                           backgroundColor: 'rgb(167 139 250)',
                        },
                     }}
                  >
                     <Tab
                        className='text-base normal-case text-violet-100'
                        label='Travel History'
                     />
                     <Tab
                        className='text-base normal-case text-violet-100'
                        label='Shipment Details'
                     />
                  </Tabs>
               </Box>
               <CustomTabPanel value={value} index={0}>
                  <div>
                     <h4 className='mb-4 text-xl font-bold'>Travel History</h4>
                     <TravelHistory data={orderDetails} />
                  </div>
               </CustomTabPanel>
               <CustomTabPanel value={value} index={1}>
                  <div className=''>
                     <h4 className='text-xl font-bold'>Shipment Details</h4>
                     <div className='mt-4 space-y-4'>
                        <div className='flex justify-between'>
                           <h5 className='text-sm'>Shipment Type</h5>
                           <h5 className='font-medium'>
                              {orderDetails2?.shipmentType}
                           </h5>
                        </div>
                        <div className='flex justify-between'>
                           <h5 className='text-sm'>Shipment Weight</h5>
                           <h5 className='font-medium'>
                              {orderDetails2?.shipmentWeight}kg
                           </h5>
                        </div>
                        <div className='flex justify-between'>
                           <h5 className='text-sm'>Shipment Cost</h5>
                           <h5 className='font-medium'>
                              ₦{orderDetails2?.shipmentCost}
                           </h5>
                        </div>
                     </div>
                  </div>
               </CustomTabPanel>
            </Box>
         </section>

         <Modal onClose={handleClose} open={open} className='center'>
            <div className='p-10 bg-gray-900 rounded-2xl'>
               <Button
                  onClick={() => router.back()}
                  className='px-0 py-1 mb-4 text-sm text-gray-400 normal-case rounded-md'
               >
                  Back
               </Button>

               <h4 className='mb-4 text-lg font-bold tracking-wide text-gray-300'>
                  Input order id
               </h4>

               <Input
                  type='text'
                  label='Order Id'
                  placeholder='12212343242'
                  setValue={setOrderId}
                  value={orderId}
               />
               <LoadingButton
                  loading={isLoading}
                  fullWidth
                  className='mt-4 text-sm text-white normal-case bg-violet-600 center'
                  onClick={handleGetTrackingDetials}
               >
                  Proceed
               </LoadingButton>
               {!currentUser && (
                  <>
                     <Divider className='w-full my-8'>or</Divider>

                     <Link href='/auth/login'>
                        <Button
                           fullWidth
                           className='text-sm text-white normal-case bg-violet-600 center'
                        >
                           Login
                        </Button>
                     </Link>
                  </>
               )}
            </div>
         </Modal>
      </Layout>
   );
}
