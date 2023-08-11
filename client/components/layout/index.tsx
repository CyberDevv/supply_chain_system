import { MetamaskContext } from '@/utils/MetamaskContext';
import Head from 'next/head';
import React from 'react';
import ConnectMetamask from '../ConnectMetamask';
import Sidebar from './Sidebar';

type LayoutProps = {
   children: React.ReactNode;
   title: string;
   requireMetaMask?: boolean;
};

const Layout = ({ children, title, requireMetaMask }: LayoutProps) => {
   const isConnected = React.useContext(MetamaskContext);
   return (
      <>
         <Head>
            <title>{title} | SupplyChain</title>
         </Head>

         <main className='start-start'>
            <Sidebar />

            <section className='w-full min-h-[calc(100vh-80px)] p-10 m-10 bg-gray-800 rounded-3xl ml-[270px]'>
               {!isConnected && requireMetaMask ? (
                  <ConnectMetamask />
               ) : (
                  children
               )}
            </section>
         </main>
      </>
   );
};

export default Layout;
