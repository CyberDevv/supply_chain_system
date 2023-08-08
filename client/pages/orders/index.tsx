import Layout from '@/components/layout';
import Election from '@/models/Election';
import dbConnect from '@/utils/dbConnect';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { Box, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { DataGrid, GridActionsCellItem, GridColDef } from '@mui/x-data-grid';
import moment from 'moment';
import Link from 'next/link';
import { useRouter } from 'next/router';

type Repo = {
   name: string;
   stargazers_count: number;
};

const ElectionOverview = ({ elections }: any) => {
   const router = useRouter();

   const rows = [
      {
         id: 1,
         orderId: '12332',
         custermerName: 'Ojo Adebowale',
         phone: '08012345678',
         origin: 'Ilorin',
         destination: 'Ibadan',
         price: '5000',
         date: '5th August, 2023',
         status: 'Delivered',
      },
   ];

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
         field: 'phone',
         headerName: 'Phone Number',
         type: 'number',
         sortable: false,
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'origin',
         headerName: 'Origin',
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
         field: 'price',
         headerName: 'Price',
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
               <Button
                  className='btn'
                  variant='contained'
                  startIcon={<AddIcon />}
               >
                  Create new Order
               </Button>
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
                        backgroundColor: 'rgb(31 41 28 )',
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

export default ElectionOverview;
