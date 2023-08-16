import { useToast } from '@/components/hooks/useToast';
import Layout from '@/components/layout';
import { swrfetcher } from '@/utils/swrFetcher';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import PostAddIcon from '@mui/icons-material/PostAdd';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { LoadingButton } from '@mui/lab';
import { Box, Button, Dialog, Skeleton } from '@mui/material';
import { DataGrid, GridActionsCellItem, GridColDef } from '@mui/x-data-grid';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { default as useSWR, default as useSwr } from 'swr';
import { Input } from '../profile';

const OrderOverview = () => {
   const router = useRouter();

   const { data, isValidating } = useSwr(`/api/order/orderList`, swrfetcher);

   const { data: currentUser } = useSWR('user', (key) => {
      const value = localStorage.getItem('userDetails');
      !!value ? JSON.parse(value) : undefined;

      if (!value) {
         router.push('/auth/login');
      }
      return value
   });

   const [trackingModal, setTrackingModal] = React.useState(false);
   const [status, setStatus] = React.useState('');
   const [location, setLocation] = React.useState('');
   const [isLoading, setIsLoading] = React.useState(false);
   const [orderId, setOrderId] = React.useState('');

   const { handleOpen, Toast } = useToast();

   const handleClose = () => {
      setTrackingModal(false);
   };

   const handleAddTracking = () => {
      setIsLoading(true);

      axios
         .post('/api/order/addTracking', {
            orderId,
            status,
            location,
         })
         .then((res) => {
            setIsLoading(false);
            setTrackingModal(false);
            handleOpen('Tracking added successfully', 'success');
         })
         .catch((err) => {
            console.log(err);
            setIsLoading(false);
            handleOpen(err?.response?.data?.error?.msg, 'error');
         });
   };

   const rows: any =
      data && currentUser
         ? data?.map((row: any, index: number) => {
              let productQuantity: number = 0;
              row?.products?.map((product: any) => {
                 productQuantity += product?.quantity;
                 return productQuantity;
              });

              return {
                 id: index + 1,
                 orderId: row?._id,
                 custermerName: row?.customerName,
                 email: row?.customerEmail,
                 destination: row?.shippingAddress,
                 method: row?.paymentMethod,
                 quantity: productQuantity,
                 date: row?.orderDate,
                 status: row?.orderStatus,
                 origin: row?.originAddress,
              };
           })
         : [];

   // datagrid columns
   const columns: GridColDef[] = [
      { field: 'id', headerName: 'ID' },
      {
         field: 'orderId',
         headerName: 'Order ID',
         sortable: false,
         flex: 1,
      },
      {
         field: 'custermerName',
         headerName: 'Customer Name',
         flex: 1,
      },
      {
         field: 'email',
         headerName: 'Customer Email',
         sortable: false,
         flex: 1,
      },
      { field: 'origin', headerName: 'Origin', flex: 1 },
      {
         field: 'destination',
         headerName: 'Destination',
         flex: 1,
      },
      {
         field: 'method',
         headerName: 'Payment Method',
         flex: 1,
      },
      {
         field: 'quantity',
         headerName: 'Products Quantity',
         type: 'number',
         flex: 1,
      },
      {
         field: 'date',
         headerName: 'Date',
         // type: 'dateTime',
         flex: 1,
      },
      {
         field: 'status',
         headerName: 'Status',
         flex: 1,
      },
      {
         field: 'action',
         headerName: '',
         sortable: false,
         flex: 1,
         renderCell: (params) => (
            <>
               <strong>
                  <GridActionsCellItem
                     icon={<RemoveRedEyeIcon />}
                     label='View'
                     onClick={() => {
                        router.push(`/tracking?id=${params?.row?.orderId}`);
                     }}
                  />
               </strong>
               <strong>
                  <GridActionsCellItem
                     icon={<PostAddIcon />}
                     label='Add Tracking'
                     onClick={() => {
                        setOrderId(params?.row?.orderId);
                        setTrackingModal(true);
                     }}
                  />
               </strong>
               <strong>
                  <GridActionsCellItem
                     icon={<EditIcon />}
                     label='Edit'
                     onClick={() =>
                        router.push(
                           `/orders/create?edit=true&orderId=${params?.row?.orderId}`
                        )
                     }
                  />
               </strong>
            </>
         ),
      },
   ];

   return (
      <Layout title='Orders Overview'>
         <Toast />
         <section>
            <h1 className='text-2xl font-bold tracking-wider'>Orders</h1>

            <div className='mt-8 between'>
               <h4 className='text-lg font-medium tracking-wider'>
                  All Orders
               </h4>
               <Link href='/orders/create'>
                  <Button
                     className='btn'
                     variant='contained'
                     startIcon={<AddIcon />}
                  >
                     Create new Order
                  </Button>
               </Link>
            </div>

            <Box className='mt-10'>
               {isValidating ? (
                  <Skeleton width={'100%'} height={200} />
               ) : (
                  <DataGrid
                     rows={rows}
                     columns={columns}
                     autoHeight
                     density='comfortable'
                     disableColumnMenu
                     disableColumnFilter
                     disableColumnSelector
                     disableRowSelectionOnClick
                     hideFooter
                     rowSelection={false}
                     className='mt-4'
                     editMode='row'
                     sx={{
                        '& .MuiDataGrid-columnHeaders': {
                           backgroundColor: 'rgb(55 65 81)',
                           fontWeight: '700',
                           fontSize: '1rem',
                        },
                        '& .MuiDataGrid-row': {},
                     }}
                  />
               )}
            </Box>
         </section>

         <Dialog onClose={handleClose} open={trackingModal}>
            <div className='min-w-[320px] w-full max-w-lg px-5 py-10 space-y-6 bg-gray-900 rounded-md col-center'>
               <div className='w-full'>
                  <Button
                     onClick={handleClose}
                     className='px-4 py-1 text-sm font-semibold text-gray-200 normal-case rounded-md'
                  >
                     Back
                  </Button>
               </div>
               <h4 className='font-bold text-gray-300'>Add Tracking Info</h4>

               <Input
                  label='Location'
                  placeholder='Location'
                  type='text'
                  value={location}
                  setValue={setLocation}
               />
               <Input
                  label='Status'
                  type='text'
                  placeholder='In Transit'
                  value={status}
                  setValue={setStatus}
               />
               <LoadingButton
                  loading={isLoading}
                  onClick={handleAddTracking}
                  className='px-6 py-2 text-sm font-semibold text-gray-200 normal-case rounded-md bg-primary'
               >
                  Add
               </LoadingButton>
            </div>
         </Dialog>
      </Layout>
   );
};

export default OrderOverview;
