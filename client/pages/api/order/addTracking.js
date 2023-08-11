import { parseCookies } from 'nookies';
import { fetcher } from '../../../utils/fetcher';

export default async function handler(req, res) {
   const { orderId, status, location } = req.body;

   const { _token } = parseCookies({ req });

   await fetcher(_token, 'POST', `/orders/${orderId}/tracking`, {
      status,
      location,
   })
      .then((response) => {
         res.status(response.status).json(response.data);
      })
      .catch((err) => {
         res.status(err.status).send(err.data);
      });
}
