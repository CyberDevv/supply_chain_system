'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

type NavItemProps = {
   label: string;
};

const Sidebar = () => {
   const pathname = usePathname();

   const NavItem = ({ label }: NavItemProps) => {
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
               {label}
            </Link>
         </li>
      );
   };

   return (
      <nav className='w-[270px] py-20 h-screen bg-gray-900'>
         <h4 className='px-8 text-xl font-bold text-gray-300'>SupplyChain</h4>

         <ul className='mt-16 space-y-5 pr-14'>
            <NavItem label='Dashboard' />
            <NavItem label='Orders' />
            <NavItem label='Tracking' />
         </ul>
      </nav>
   );
};

export default Sidebar;
