import { LoadingButton } from '@mui/lab';
import { Button, Divider } from '@mui/material';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Id } from 'react-toastify';

type AuthProps = {
   children: React.ReactNode;
   title: string;
   handleSubmit: (event: React.FormEvent) => Id | undefined;
   loading: boolean;
};

const Auth = ({ children, title, handleSubmit, loading }: AuthProps) => {
   return (
      <main className='w-full'>
         <Head>
            <title>{title || 'Auth'} | SupplyChain</title>
         </Head>

         <div className='h-screen center'>
            <div className='w-full max-w-sm p-8 bg-gray-800 rounded-xl'>
               <p className='text-2xl font-bold leading-8 tracking-wide text-center'>
                  {title}
               </p>
               <form className='mt-6 space-y-4'>
                  {children}
                  <LoadingButton
                     loading={loading}
                     className='block w-full bg-violet-400 hover:bg-violet-500 transition-colors text-center text-gray-900 font-semibold p-3 rounded-md border-[none]'
                     onClick={handleSubmit}
                  >
                     {title}
                  </LoadingButton>
               </form>
               <p className='mt-4 text-xs leading-4 text-center text-gray-400'>
                  {title === 'Sign In'
                     ? 'Don&apos;t have an account?'
                     : 'Already have an account?'}
                  <Link
                     href={
                        title === 'Sign In' ? '/auth/register' : '/auth/login'
                     }
                     className='ml-1 font-medium hover:underline'
                  >
                     {title === 'Sign In' ? 'Sign up' : 'log in'}
                  </Link>
               </p>
            </div>
         </div>
      </main>
   );
};

export default Auth;
