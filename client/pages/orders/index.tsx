import Layout from '@/components/layout';
import { swrfetcher } from '@/utils/swrFetcher';
import AddIcon from '@mui/icons-material/Add';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { Box, Button } from '@mui/material';
import { DataGrid, GridActionsCellItem, GridColDef } from '@mui/x-data-grid';
import moment from 'moment';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import useSwr from 'swr';

type Repo = {
   name: string;
   stargazers_count: number;
};

const OrderOverview = ({ elections }: any) => {
   const router = useRouter();

   const { data } = useSwr(`/api/order/orderList`, swrfetcher);

   const rows = data
      ? data?.map((row, index) => {
           let productQuantity = 0;
           row?.products?.map((product: any) => {
              productQuantity += product?.quantity;
              return productQuantity;
           });

           return {
              id: index + 1,
              orderId: row?.orderId,
              custermerName: row?.customerName,
              email: row?.customerEmail,
              destination: row?.shippingAddress,
              method: row?.paymentMethod,
              quantity: productQuantity,
              date: row?.orderDate,
              status: row?.orderStatus,
           };
        })
      : [];

   // datagrid columns
   const columns: GridColDef[] = [
      { field: 'id', headerName: 'ID', minWidth: 90 },
      {
         field: 'orderId',
         headerName: 'Order ID',
         sortable: false,
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'custermerName',
         headerName: 'Customer Name',
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'email',
         headerName: 'Customer Email',
         sortable: false,
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'destination',
         headerName: 'Destination',
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'method',
         headerName: 'Payment Method',
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'quantity',
         headerName: 'Products Quantity',
         type: 'number',
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'date',
         headerName: 'Date',
         // type: 'dateTime',
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'status',
         headerName: 'Status',
         minWidth: 100,
         flex: 1,
      },
   ];

   return (
      <Layout title='Orders Overview'>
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

            <Box sx={{ minWidth: '000%' }} className='mt-10'>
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
            </Box>
         </section>
      </Layout>
   );
};

export default OrderOverview;
