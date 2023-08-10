import { Input } from '@/components/Input';
import { useToast } from '@/components/hooks/useToast';
import Auth from '@/components/layout/Auth';
import axios from 'axios';
import Router from 'next/router';
import React from 'react';
import { setCookie } from 'nookies';

const Login = () => {
   const [email, setEmail] = React.useState('admin@test.com');
   const [password, setPassword] = React.useState('string');
   const [loading, setLoading] = React.useState<boolean>(false);

   const { handleOpen, Toast } = useToast();

   const handleSubmit = (event: React.FormEvent) => {
      event?.preventDefault();

      setLoading(true);

      // validate inputs
      if (!email || !password) {
         return handleOpen('Fill all empty inputs', 'error');
      }

      axios
         .post('/api/auth/login', { email, password })
         .then((res) => {
            // set userDetails to storage
            localStorage.setItem(
               'userDetails',
               JSON.stringify(res?.data?.userDetails)
            );

            // set token to cookies
            setCookie(null, '_token', res.data.token, {
               expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
               path: '/',
            });

            handleOpen('redirecting...', 'success');

            Router.push('/');

            setEmail('');
            setPassword('');
            setLoading(false);
         })
         .catch((err) => {
            console.log('Error ==>', err?.response?.data);
            handleOpen(err?.response?.data?.error?.msg, 'error');
            setLoading(false);
         });
   };

   return (
      <Auth title='Sign In' handleSubmit={handleSubmit} loading={loading}>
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
      </Auth>
   );
};

export default Login;
