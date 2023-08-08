'use client';

import Link from 'next/link';
import React from 'react';
import { Input } from '@/components/Input';
import { useToast } from '@/components/hooks/useToast';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { LoadingButton } from '@mui/lab';

const Page = () => {
   const router = useRouter();

   const [email, setEmail] = React.useState<string>('');
   const [password, setPassword] = React.useState<string>('');
   const [loading, setLoading] = React.useState(false);

   const { handleOpen, Toast } = useToast();

   const handleSubmit = (
      e: React.MouseEvent<HTMLButtonElement, MouseEvent>
   ): void => {
      e.preventDefault();

      setLoading(true);

      axios
         .post(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/login`, {
            email,
            password,
         })
         .then((res) => {
            setEmail('');
            setPassword('');

            handleOpen('Login successful', 'success');

            // save user token to localstorage
            localStorage.setItem('user', JSON.stringify(res?.data));

            // redirect to login page
            router.push('/');
            setLoading(false);
         })
         .catch((err) => {
            handleOpen(err.response?.data?.error?.msg, 'error');
            setLoading(false);
         });
   };

   return (
      <>
         <Toast />

         <Input
            label='Email'
            placeholder='name@exmple.com'
            setValue={setEmail}
            type='email'
            value={email}
         />
         <Input
            label='Password'
            placeholder='********'
            setValue={setPassword}
            type='password'
            value={password}
         />
         <div className='flex justify-end text-xs leading-4 text-gray-400 mt-2 mb-3.5 mx-0'>
            <Link className='text-sm text-gray-100 hover:underline' href='#'>
               Forgot Password ?
            </Link>
         </div>

         <LoadingButton
            loading={loading}
            className='block w-full bg-violet-400 hover:bg-violet-500 transition-colors text-center text-gray-900 font-semibold p-3 rounded-md border-[none]'
            onClick={handleSubmit}
         >
            Sign up
         </LoadingButton>
      </>
   );
};

export default Page;
