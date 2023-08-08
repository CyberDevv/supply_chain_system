import Layout from '@/components/layout';
import { Box, Button, Step, StepLabel, Stepper } from '@mui/material';
import StepConnector, {
   stepConnectorClasses,
} from '@mui/material/StepConnector';
import { styled } from '@mui/material/styles';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import React from 'react';
import TravelHistory from '@/components/TravelHistory';
import Link from 'next/link';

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
               <Typography>{children}</Typography>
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
   const [searchValue, setSearchValue] = React.useState<String>('');
   const [value, setValue] = React.useState(0);

   const handleChange = (event: React.SyntheticEvent, newValue: number) => {
      setValue(newValue);
   };

   const steps = [
      {
         label: 'Order Recieved',
         date: 'August 1st, 2023',
      },
      {
         label: 'On Transit',
         date: 'August 1st, 2023',
      },
      {
         label: 'On Transit',
         date: 'August 1st, 2023',
      },
      {
         label: 'Delevered',
         date: '...',
      },
   ];

   return (
      <Layout title='Vote'>
         <section>
            <h1 className='text-2xl font-bold tracking-wider'>
               Track your Package
            </h1>

            <div className='mt-8 between'>
               <h4 className=''>Package 0222313334</h4>
               <Button
                  className='text-base normal-case text-violet-400'
                  variant='text'
               >
                  Track another Package
               </Button>
            </div>

            <div className='mt-4 space-y-2 text-center'>
               <h2 className='text-3xl font-bold'>In Transit</h2>
               <p className='tracking-wide'>
                  {' '}
                  Estimated Delivery: Wednesday Aug 9, 2023
               </p>
            </div>

            <Stepper
               activeStep={2}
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
                  <h5 className='font-medium'>Lagos, Nigeria</h5>
               </div>
               <div className='text-center'>
                  <h5 classNametext-sm=''>To</h5>
                  <h5 className='font-medium'>Abuja, Nigeria</h5>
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
                     <TravelHistory />
                  </div>
               </CustomTabPanel>
               <CustomTabPanel value={value} index={1}>
                  <div className=''>
                     <h4 className='text-xl font-bold'>Shipment Details</h4>
                     <div className='mt-4 space-y-4'>
                        <div className='flex justify-between'>
                           <h5 className='text-sm'>Shipment Type</h5>
                           <h5 className='font-medium'>Package</h5>
                        </div>
                        <div className='flex justify-between'>
                           <h5 className='text-sm'>Shipment Weight</h5>
                           <h5 className='font-medium'>2.5kg</h5>
                        </div>
                        <div className='flex justify-between'>
                           <h5 className='text-sm'>Shipment Cost</h5>
                           <h5 className='font-medium'>$ 20</h5>
                        </div>
                     </div>
                  </div>
               </CustomTabPanel>
            </Box>
         </section>
      </Layout>
   );
}
