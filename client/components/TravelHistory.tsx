import { DataGrid, GridColDef } from '@mui/x-data-grid';

const TravelHistory = () => {
   const columns: GridColDef[] = [
      { field: 'id', headerName: 'id', width: 0 },
      {
         field: 'status',
         headerName: 'Status',
         sortable: false,
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'date',
         headerName: 'Date/Time',
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'location',
         headerName: 'Location',
         sortable: false,
         minWidth: 100,
         flex: 1,
      },
      {
         field: 'activity',
         headerName: 'Activity',
         minWidth: 100,
         flex: 1,
      },
   ];

   const rows = [
      {
         id: 1,
         status: 'On transit',
         date: '01/07/2023 05:40PM',
         location: 'Apapa, Lagos, Nig.',
         activity: 'Order Processed',
      },
      {
         id: 2,
         status: 'Shipped',
         date: '01/07/2023 05:40PM',
         location: 'Apapa, Lagos, Nig.',
         activity: 'Order Processed',
      },
   ];

   return (
      <DataGrid
         rows={rows}
         columns={columns}
         autoHeight
         hideFooter
         disableRowSelectionOnClick
         disableColumnFilter
         disableColumnMenu
         rowHeight={70}
         columnVisibilityModel={{ id: false }}
      />
   );
};

export default TravelHistory;
