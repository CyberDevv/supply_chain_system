import { DataGrid, GridColDef } from '@mui/x-data-grid';
import moment from 'moment';

const TravelHistory = ({ data }: { data: any }) => {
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

   type Row = {
      _id: string;
      status: string;
      location: string;
      timestamp: string;
   };
   const rows: Row[] = data
      ? data?.map((row: Row) => {
           return {
              id: row?._id,
              status: row?.status,
              date: moment(row?.timestamp).format('DD/MM/YYYY hh:mmA'),
              location: row?.location,
              activity: 'Order Processed',
           };
        })
      : [];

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
         sx={{
            '& .MuiDataGrid-columnHeaders': {
               backgroundColor: 'rgb(55 65 81)',
               fontWeight: '700',
               fontSize: '1rem',
            },
            '& .MuiDataGrid-row': {},
         }}
      />
   );
};

export default TravelHistory;
