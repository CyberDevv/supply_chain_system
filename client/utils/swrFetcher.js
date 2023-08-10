import Router from 'next/router';
import { destroyCookie } from 'nookies';

export async function swrfetcher(url) {
   const res = await fetch(url);

   if (!res.ok) {
      if (res.status === 401) {
         localStorage.removeItem('userType');
         sessionStorage.removeItem('userType');
         destroyCookie(null, '_token');
         Router.push('/auth/login');
      }
   }

   return res.json();
}
