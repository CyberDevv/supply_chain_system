'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import AirportShuttleIcon from '@mui/icons-material/AirportShuttle';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';

type NavItemProps = {
   label: string;
   icon: React.ReactNode;
};

const Sidebar = () => {
   const pathname = usePathname();

   const NavItem = ({ label, icon }: NavItemProps) => {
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

   return (
      <nav className='w-[270px] py-20 h-screen bg-gray-900'>
         <h4 className='px-8 text-xl font-bold text-gray-300'>SupplyChain</h4>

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
      </nav>
   );
};

export default Sidebar;
