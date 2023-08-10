import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';

type Data = {
   msg?: string;
   error?: any;
};

export default async function handler(
   req: NextApiRequest,
   res: NextApiResponse<Data>
) {
   const { email, password, confirmPassword, name, companyName } = req.body;

   axios
      .post(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/register`, {
         name,
         email,
         companyName,
         password,
         confirmPassword,
      })
      .then((response) => {
         // console.log('Response from server >>>>', response.data)
         res.status(response.status).json(response.data);
      })
      .catch((err) => {
         if (err) {
            console.log('Error from server >>>>', err.response?.data);
            res.status(err?.response?.status).send(err?.response?.data);
         } else {
            console.log('Error from server >>>>', err);
         }
      });
}
