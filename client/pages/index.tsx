import Head from 'next/head';
import { useRouter } from 'next/router';
import React from 'react';
import useSWR from 'swr';

const Index = () => {
   const router = useRouter();

   const { data: currentUser } = useSWR('user', (key) => {
      const value = localStorage.getItem('userDetails');
      !!value ? JSON.parse(value) : undefined;

      if (value) {
          router.push('/orders');
      } else {
          router.push('/tracking');
      }
   });

   return (
      <>
         <Head>
            <title>SupplyChain</title>
         </Head>

         <div className='h-screen center'>
            <div className='border-r-4 rounded-full w-14 border-violet-400 h-14 animate-spin' />
         </div>
      </>
   );
};

export default Index;
