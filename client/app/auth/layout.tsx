'use client';

import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import Head from 'next/head';

type PageProps = {
   children: React.ReactNode;
};

export default function RootLayout({ children }: PageProps) {
   const pathname = usePathname();

   return (
      <>
         <Head>
            <title>
               {pathname.includes('login') ? 'Login' : 'Sign Up'} | SupplyChain
            </title>
         </Head>

         <div className='h-screen center'>
            <div className='w-full max-w-sm p-8 bg-gray-800 rounded-xl'>
               <p className='text-2xl font-bold leading-8 tracking-wide text-center'>
                  {pathname.includes('login') ? 'Login' : 'Sign Up'}
               </p>
               <form className='mt-6 space-y-4'>
                  {children}
               </form>
               <p className='mt-4 text-xs leading-4 text-center text-gray-400'>
                  {pathname.includes('login')
                     ? 'Don&apos;t have an account?'
                     : 'Already have an account?'}
                  <Link
                     href={
                        pathname.includes('login')
                           ? '/auth/register'
                           : '/auth/login'
                     }
                     className='ml-1 font-medium hover:underline'
                  >
                     {pathname.includes('login') ? 'Sign up' : 'log in'}
                  </Link>
               </p>
            </div>
         </div>
      </>
   );
}
