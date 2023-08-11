import { parseCookies } from 'nookies';
import { fetcher } from '../../../utils/fetcher';

export default async function handler(req, res) {
   const { _token } = parseCookies({ req });

   const { orderId } = req.body;

   await fetcher(_token, 'GET', `/orders/${orderId}/tracking`)
      .then((response) => {
         res.status(response.status).json(response.data);
      })
      .catch((err) => {
         res.status(err.status).send(err.data);
      });
}
