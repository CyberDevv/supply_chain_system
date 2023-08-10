import { parseCookies } from 'nookies';
import { fetcher } from '../../../utils/fetcher';

export default async function handler(req, res) {
   const {
      orderId,
      customerName,
      customerEmail,
      shippingAddress,
      orderDate,
      paymentMethod,
      orderStatus,
      products,
   } = req.body;

   const { _token } = parseCookies({ req });

   await fetcher(_token, 'POST', '/orders', {
      orderId,
      customerName,
      customerEmail,
      shippingAddress,
      orderDate,
      paymentMethod,
      orderStatus,
      products,
   })
      .then((response) => {
         res.status(response.status).json(response.data);
      })
      .catch((err) => {
         res.status(err.status).send(err.data);
      });
}
