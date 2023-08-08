'use client';

import { Input } from '@/components/Input';
import { useToast } from '@/components/hooks/useToast';
import { LoadingButton } from '@mui/lab';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { MouseEventHandler } from 'react';

const Page = () => {
   const router = useRouter();
   
   const [email, setEmail] = React.useState<string>('');
   const [password, setPassword] = React.useState<string>('');
   const [confirmPassword, setConfirmPassword] = React.useState<string>('');
   const [role, setRole] = React.useState<string>('');
   const [name, setName] = React.useState<string>('');
   const [companyName, setCompanyName] = React.useState<string>('');
   const [loading, setLoading] = React.useState(false);

   const { handleOpen, Toast } = useToast();

   const handleSubmit = (
      e: React.MouseEvent<HTMLButtonElement, MouseEvent>
   ): void => {
      e.preventDefault();

      setLoading(true);

      axios
         .post(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/register`, {
            name: name,
            email: email,
            companyName: companyName,
            password: password,
            confirmPassword: confirmPassword,
            role: role,
         })
         .then((res) => {
            setName('');
            setEmail('');
            setCompanyName('');
            setPassword('');
            setConfirmPassword('');
            setRole('');

            handleOpen(res?.data?.message, 'success');

            // redirect to login page
            router.push('/auth/login');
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
            label='Name'
            placeholder='Name'
            setValue={setName}
            type='text'
            value={name}
         />
         <Input
            label='Email'
            placeholder='name@exmple.com'
            setValue={setEmail}
            type='email'
            value={email}
         />
         <Input
            label='Company Name (Optional)'
            placeholder='Company Name'
            setValue={setCompanyName}
            type='text'
            value={companyName}
         />
         <Input
            label='Role'
            placeholder='Role'
            setValue={setRole}
            type='text'
            value={role}
            isCombo={['Supplier', 'Buyer']}
         />
         <Input
            label='Password'
            placeholder='********'
            setValue={setPassword}
            type='password'
            value={password}
         />
         <Input
            label='Confirm Password'
            placeholder='********'
            setValue={setConfirmPassword}
            type='password'
            value={confirmPassword}
         />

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
