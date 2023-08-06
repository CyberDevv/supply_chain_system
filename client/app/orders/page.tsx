'use client';

import AddIcon from '@mui/icons-material/Add';
import { Box, Button, TextField } from '@mui/material';
import { DataGrid, GridColDef, GridValueGetterParams } from '@mui/x-data-grid';
import React from 'react';

const Page = () => {
   const [searchValue, setSearchValue] = React.useState<String>('');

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

   const CustomToolbar = () => {
      return (
         <div className='px-4 mt-4 mb-4 between'>
            <div className='flex items-center justify-start space-x-4'>
               <TextField
                  className=''
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
               />
               <Button className='btn' variant='contained'>
                  Search
               </Button>
            </div>

            {/* <div className='flex items-center justify-start space-x-4'>
               <TextField
               placeholder= "Search by order ID"
               type= "search"
                  className=''
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
               />
            </div> */}
         </div>
      );
   };

   return (
      <section>
         <h1 className='text-2xl font-bold tracking-wider'>Orders</h1>

         <div className='mt-8 between'>
            <h4 className='text-lg font-medium tracking-wider'>All Orders</h4>
            <Button className='btn' variant='contained' startIcon={<AddIcon />}>
               Create new Order
            </Button>
         </div>

         <Box sx={{ minWidth: '000%' }} className='mt-10'>
            <DataGrid
               rows={rows}
               columns={columns}
               autoHeight
               slots={{ toolbar: CustomToolbar }}
               initialState={{
                  pagination: {
                     paginationModel: {
                        pageSize: 10,
                     },
                  },
               }}
               pageSizeOptions={[10]}
               disableRowSelectionOnClick
               disableColumnFilter
               disableColumnMenu
            />
         </Box>
      </section>
   );
};

export default Page;
``;
