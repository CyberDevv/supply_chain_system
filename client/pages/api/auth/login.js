import axios from 'axios';

export default async function handler(req, res) {
   const { email, password } = req.body;

   axios
      .post(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/login`, {
         email,
         password,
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
