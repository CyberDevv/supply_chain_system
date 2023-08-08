'use client';

import { Inter } from 'next/font/google';
import '../styles/globals.css';
import Sidebar from '@/components/Sidebar';
import {
   createTheme,
   StyledEngineProvider,
   ThemeProvider,
} from '@mui/material';
import { usePathname } from 'next/navigation';

const inter = Inter({ subsets: ['latin'] });

declare module '@mui/material/styles' {
   interface BreakpointOverrides {
      xs: true;
      sm: true;
      md: true;
      lg: true;
      xl: true;
      '2xl': true;
   }
}

const theme = createTheme({
   breakpoints: {
      values: {
         xs: 0,
         sm: 640,
         md: 768,
         lg: 1024,
         xl: 1280,
         '2xl': 1536,
      },
   },
   palette: {
      mode: 'dark',
   },
});

// export const metadata = {
//    title: 'SupplyChain',
//    description: 'A supply chain management system',
// };

export default function RootLayout({
   children,
}: {
   children: React.ReactNode;
}) {
   const pathname = usePathname();

   return (
      <html lang='en'>
         <body className={`${inter.className} start-start`}>
            <ThemeProvider theme={theme}>
               <StyledEngineProvider injectFirst>
                  {pathname.includes('auth') ? (
                     <main className='w-full'>
                        {children}
                     </main>
                  ) : (
                     <>
                        <Sidebar />
                        <main className='w-full h-[calc(100vh-80px)] p-10 m-10 bg-gray-800 rounded-3xl'>
                           {children}
                        </main>
                     </>
                  )}
               </StyledEngineProvider>
            </ThemeProvider>
         </body>
      </html>
   );
}
