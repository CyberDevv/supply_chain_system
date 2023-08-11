import AirportShuttleIcon from '@mui/icons-material/AirportShuttle';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import { Button } from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';

const Navbar = () => {
   return (
      <nav className='w-[270px] py-20 h-screen bg-gray-900 fixed'>
         <h4 className='px-8 text-xl font-bold text-gray-300'>SupplyChain</h4>

         <div className='h-full pb-10 col-between'>
            <ul className='mt-16 space-y-5 pr-14'>
               <NavItem
                  label='Dashboard'
                  icon={<SpaceDashboardIcon className='text-xl' />}
               />
               <NavItem
                  label='Orders'
                  icon={<AirportShuttleIcon className='text-xl' />}
               />
               <NavItem
                  label='Tracking'
                  icon={<GpsFixedIcon className='text-xl' />}
               />
            </ul>
            <Button
               startIcon={<LogoutOutlinedIcon />}
               className={`mt-8 w-full px-6 py-3 text-base tracking-wider rounded-md normal-case px start text-gray-300 hover:text-red-500 hover:bg-red-100`}
            >
               Logout
            </Button>
         </div>
      </nav>
   );
};

type NavlinkProps = {
   label: string;
   icon: JSX.Element;
};

const NavItem = ({ label, icon }: NavlinkProps) => {
   const { pathname } = useRouter();
   let active;

   if (pathname === '/' && label === 'Dashboard') {
      active = true;
   } else if (pathname === `/${label.toLowerCase()}`) {
      active = true;
   }

   return (
      <li>
         <Link
            href={`/${label === 'Dashboard' ? '' : label.toLowerCase()}`}
            className={`px-8 py-3 inline-block w-full font-medium rounded-r-full  ${
               active
                  ? 'bg-violet-400 text-gray-900'
                  : 'text-gray-300 hover:text-gray-100'
            }`}
         >
            <div className='space-x-2 inline-start'>
               <span>{icon}</span>
               <span>{label}</span>
            </div>
         </Link>
      </li>
   );
};

export default Navbar;
