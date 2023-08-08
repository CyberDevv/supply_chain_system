import { Input } from '@/components/Input';
import Auth from '@/components/layout/Auth';
import { LoadingButton } from '@mui/lab';
import { TextField } from '@mui/material';
import axios from 'axios';
import Router from 'next/router';
import React from 'react';
import { toast } from 'react-toastify';

const Register = () => {
   const [email, setEmail] = React.useState<string>('');
   const [password, setPassword] = React.useState<string>('');
   const [confirmPassword, setConfirmPassword] = React.useState<string>('');
   const [role, setRole] = React.useState<string>('');
   const [name, setName] = React.useState<string>('');
   const [companyName, setCompanyName] = React.useState<string>('');
   const [loading, setLoading] = React.useState<boolean>(false);

   const handleSubmit = (event: React.FormEvent) => {
      event?.preventDefault();

      setLoading(true);

      // validate inputs
      if (!name || !email || !password || !confirmPassword) {
         return toast.error('Fill all empty inputs');
      }

      // check if password matches
      if (password !== confirmPassword) {
         return toast.error('Password do not match!');
      }

      axios
         .post('/api/auth/register', { name, email, password })
         .then((res) => {
            toast.success(res?.data?.msg);

            Router.push('/auth/login');

            setName('');
            setEmail('');
            setPassword('');
            setConfirmPassword('');
            setLoading(false);
         })
         .catch((err) => {
            console.log('Error ==>', err?.response?.data);
            toast.error(err?.response?.data?.error);
            setLoading(false);
         });
   };

   return (
      <Auth title='Sign Up' handleSubmit={handleSubmit} loading={loading}>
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
      </Auth>
   );
};

export default Register;
