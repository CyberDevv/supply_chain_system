import { Input } from '@/components/Input';
import { useToast } from '@/components/hooks/useToast';
import Auth from '@/components/layout/Auth';
import axios from 'axios';
import Router from 'next/router';
import React from 'react';

const Register = () => {
   const [email, setEmail] = React.useState<string>('');
   const [password, setPassword] = React.useState<string>('');
   const [confirmPassword, setConfirmPassword] = React.useState<string>('');
   const [name, setName] = React.useState<string>('');
   const [companyName, setCompanyName] = React.useState<string>('');
   const [loading, setLoading] = React.useState<boolean>(false);

   const { handleOpen, Toast } = useToast();

   const handleSubmit = (event: React.FormEvent) => {
      event?.preventDefault();

      setLoading(true);

      // validate inputs
      if (!name || !email || !password || !confirmPassword) {
         return handleOpen('Fill all empty inputs', 'error');
      }

      // check if password matches
      if (password !== confirmPassword) {
         return handleOpen('Password do not match!', 'error');
      }

      axios
         .post('/api/auth/register', {
            email,
            password,
            confirmPassword,
            name,
            companyName,
         })
         .then((res) => {
            Router.push('/auth/login');

            setEmail('');
            setPassword('');
            setConfirmPassword('');
            setName('');
            setCompanyName('');
            setLoading(false);
         })
         .catch((err) => {
            console.log('Error ==>', err?.response?.data);
            handleOpen(err?.response?.data?.error?.msg, 'error');
            setLoading(false);
         });
   };

   return (
      <Auth title='Sign Up' handleSubmit={handleSubmit} loading={loading}>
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
      </Auth>
   );
};

export default Register;
