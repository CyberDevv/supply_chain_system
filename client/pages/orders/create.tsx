import { useToast } from '@/components/hooks/useToast';
import Layout from '@/components/layout';
import { LoadingButton } from '@mui/lab';
import { Button, Dialog } from '@mui/material';
import axios from 'axios';
import { useRouter } from 'next/router';
import React from 'react';
import useSWR from 'swr';
import { v4 as uuidv4 } from 'uuid';
import { Input } from '../profile';

const Create = () => {
   const [open, setOpen] = React.useState(false);
   const [customerName, setCustomerName] = React.useState('');
   const [customerEmail, setCustomerEmail] = React.useState('');
   const [shippingAddress, setshippingAddress] = React.useState('');
   const [originAddress, setoriginAddress] = React.useState('');
   const [shipmentType, setshipmentType] = React.useState('');
   const [shipmentWeight, setshipmentWeight] = React.useState('');
   const [shipmentCost, setshipmentCost] = React.useState('');
   const [orderDate, setorderDate] = React.useState('');
   const [paymentMethod, setpaymentMethod] = React.useState('');
   const [orderStatus, setorderStatus] = React.useState('');
   const [productName, setProductName] = React.useState('');
   const [productQuantity, setProductQuantity] = React.useState('');
   const [productPrice, setProductPrice] = React.useState('');
   const [contractAddress, setContractAddress] = React.useState('');
   const [abi, setAbi] = React.useState([]);
   const [isLoading, setIsLoading] = React.useState(false);
   const [loading, setLoading] = React.useState(false);

   const router = useRouter();

   const { data: currentUser } = useSWR('user', (key) => {
      const value = localStorage.getItem('userDetails');
      !!value ? JSON.parse(value) : undefined;

      if (!value) {
         router.push('/auth/login');
      }
   });

   // get url parameters
   const { edit, orderId } = router.query;

   const [products, setProducts] = React.useState<any[]>([]);

   const { handleOpen, Toast } = useToast();

   const handleClose = () => {
      setOpen(false);
   };

   const handleAddProduct = () => {
      setProducts([
         ...products,
         {
            name: productName,
            quantity: productQuantity,
            price: productPrice,
         },
      ]);

      setProductName('');
      setProductQuantity('');
      setProductPrice('');

      setOpen(false);
   };

   const handleCreateOrder = async () => {
      setIsLoading(true);

      if (
         !customerName ||
         !customerEmail ||
         !shippingAddress ||
         !orderDate ||
         !paymentMethod ||
         !orderStatus ||
         !originAddress ||
         !shipmentType ||
         !shipmentWeight ||
         !shipmentCost ||
         products.length === 0
      ) {
         handleOpen('Please fill in all the fields', 'error');
         setIsLoading(false);
         return;
      }

      const url = edit ? '/api/order/editOrder' : '/api/order/create';

      try {
         // const { userAddress, nonce, contract, web3 }: any = await web3Init(
         //    setContractAddress,
         //    setAbi,
         //    abi,
         //    contractAddress
         // );

         // extract product names
         const productNames = [];
         for (let i = 0; i < products.length; i++) {
            productNames.push(products[i].productName);
         }

         // Convert the orderDate to timestamps
         const orderDatetamp = Math.floor(new Date(orderDate).getTime() / 1000);

         if (!edit) {
            const orderId = uuidv4();
         }

         // Create the transaction object
         // const transaction = {
         //    from: userAddress,
         //    to: contractAddress,
         //    nonce: nonce,
         //    // gas: 200000,
         //    data: contract.methods
         //       ?.createElection(
         //          title,
         //          startDatetamp,
         //          endDatetamp,
         //          productNames,
         //          orderId
         //       )
         //       .encodeABI(),
         // };

         // // Sign the transaction using Metamask
         // await web3.eth
         // .sendTransaction(transaction)
         // .then(async (res) => {
         await axios
            .post(url, {
               orderId,
               customerName,
               customerEmail,
               shippingAddress,
               orderDate: orderDatetamp,
               paymentMethod,
               orderStatus,
               originAddress,
               shipmentType,
               shipmentWeight,
               shipmentCost,
               products,
            })
            .then((res) => {
               setIsLoading(false);
               handleOpen(
                  edit
                     ? 'Order edited successfully'
                     : 'Order created successfully',
                  'success'
               );

               setCustomerName('');
               setCustomerEmail('');
               setshippingAddress('');
               setorderDate('');
               setpaymentMethod('');
               setorderStatus('');
               setoriginAddress('');
               setshipmentType('');
               setshipmentWeight('');
               setshipmentCost('');
               setProducts([]);

               if (edit) {
                  router.push('/orders');
               }
            })
            .catch((err) => {
               console.log(err);
               setIsLoading(false);
               handleOpen(err?.response?.data?.error?.msg, 'error');
            });
         // })
         // .catch((err) => {
         // console.log(err);
         // setIsLoading(false);
         // handleOpen('Something went wrong', 'error');
         // });
      } catch (error: any) {
         if (error) {
            handleOpen(error?.response?.data?.error?.msg, 'error');

            setIsLoading(false);
            console.log(error);
         }
      }
   };

   // fetch order details if edit is true
   React.useEffect(() => {
      if (edit && orderId) {
         setLoading(true);

         axios
            .post('/api/order/getOrder', { orderId })
            .then((res) => {
               setLoading(false);

               setCustomerName(res?.data?.customerName);
               setCustomerEmail(res?.data?.customerEmail);
               setshippingAddress(res?.data?.shippingAddress);
               setoriginAddress(res?.data?.originAddress);
               setshipmentType(res?.data?.shipmentType);
               setshipmentWeight(res?.data?.shipmentWeight);
               setshipmentCost(res?.data?.shipmentCost);
               setorderDate(res?.data?.orderDate);
               setpaymentMethod(res?.data?.paymentMethod);
               setorderStatus(res?.data?.orderStatus);

               // set the product
               res?.data?.products.map((product) => {
                  setProducts([
                     ...products,
                     {
                        name: product.name,
                        quantity: product.quantity,
                        price: product.price,
                     },
                  ]);
               });
            })
            .catch((err) => {
               setLoading(false);
               handleOpen(err.response, 'error');
               console.log('errr >>>', err.response);
            });
      }
   }, [edit, orderId]);

   return (
      <Layout
         title={edit ? 'Edit Order' : 'Create Order'}
         // requireMetaMask
      >
         <Toast />
         {loading && edit ? (
            <div>Loading...</div>
         ) : (
            <section className='pt-10'>
               <Button
                  onClick={() => router.back()}
                  className='px-4 py-1 mb-8 text-sm font-semibold text-gray-400 normal-case rounded-md'
               >
                  Back
               </Button>

               <h4 className='text-3xl font-bold tracking-wide text-gray-200'>
                  {edit ? 'Edit Order' : 'Create New Order'}
               </h4>
               <p className='mt-4 text-base text-gray-400'>
                  {edit ? 'Edit your order' : 'Create a new order'}
               </p>

               <form className='py-10 space-y-10 '>
                  <div className='grid grid-cols-2 gap-x-20'>
                     <Input
                        label='Customer Name'
                        placeholder='Customer Name'
                        type='text'
                        value={customerName}
                        setValue={setCustomerName}
                     />
                     <Input
                        label='Customer Email'
                        placeholder='custormer@example.com'
                        type='email'
                        value={customerEmail}
                        setValue={setCustomerEmail}
                     />
                  </div>

                  <div className='grid grid-cols-2 gap-x-20'>
                     <Input
                        label='Shipping Address'
                        placeholder='Shipping Address'
                        type='text'
                        value={shippingAddress}
                        setValue={setshippingAddress}
                     />
                     <Input
                        label='Order Date'
                        type='datetime-local'
                        value={orderDate}
                        setValue={setorderDate}
                     />
                  </div>

                  <div className='grid grid-cols-2 gap-x-20'>
                     <Input
                        label='Origin Address'
                        placeholder='Origin Address'
                        type='text'
                        value={originAddress}
                        setValue={setoriginAddress}
                     />
                     <Input
                        label='Shipment Type'
                        placeholder='Shipment Type'
                        type='text'
                        value={shipmentType}
                        setValue={setshipmentType}
                     />
                  </div>

                  <div className='grid grid-cols-2 gap-x-20'>
                     <Input
                        label='Shipment Weight'
                        placeholder='Shipment Weight'
                        type='number'
                        value={shipmentWeight}
                        setValue={setshipmentWeight}
                     />
                     <Input
                        label='Shipment Cost'
                        placeholder='Shipment Cost'
                        type='number'
                        value={shipmentCost}
                        setValue={setshipmentCost}
                     />
                  </div>

                  <div className='grid grid-cols-2 gap-x-20'>
                     <Input
                        label='Payment Method'
                        value={paymentMethod}
                        setValue={setpaymentMethod}
                        select={[
                           'Payment on Delivery',
                           'Bank Transfer',
                           'Card Payment',
                        ]}
                     />
                     <Input
                        label='Order Status'
                        value={orderStatus}
                        setValue={setorderStatus}
                        select={[
                           'pending',
                           'processing',
                           'shipped',
                           'delivered',
                        ]}
                     />
                  </div>

                  <div>
                     <div className='mt-2 space-x-4 between'>
                        <h5 className='font-bold'>Products</h5>

                        <Button
                           onClick={() => setOpen(true)}
                           className='px-4 py-2 text-sm font-semibold text-gray-200 normal-case rounded-md bg-primary'
                        >
                           Add Products
                        </Button>
                     </div>

                     <div className='mt-4'>
                        {products.length === 0 ? (
                           <p className='mt-4 text-center text-gray-200'>
                              No products added
                           </p>
                        ) : (
                           <div className='grid w-full grid-cols-3 gap-10 mt-4'>
                              {products
                                 .map((product, index) => (
                                    <div
                                       key={index}
                                       className='p-8 bg-gray-700 rounded-lg col-center'
                                    >
                                       <div className='w-24 h-24 bg-gray-600 rounded-full min-w-fit' />
                                       <div>
                                          <h5 className='mt-2 text-lg font-bold text-center text-gray-200'>
                                             {product.name}
                                          </h5>
                                          <p className='mt-1 text-center text-gray-200'>
                                             Quantity: {product.quantity}
                                          </p>
                                          <p className='mt-1 text-center text-gray-200'>
                                             Price: {product.price}
                                          </p>
                                       </div>
                                       <Button
                                          onClick={() => setOpen(true)}
                                          className='px-4 py-2 mt-4 text-sm font-semibold text-gray-200 normal-case rounded-md bg-primary'
                                       >
                                          Edit Details
                                       </Button>
                                    </div>
                                 ))
                                 .reverse()}
                           </div>
                        )}
                     </div>
                  </div>

                  <div className='w-full !mt-20 center'>
                     <LoadingButton
                        loading={isLoading}
                        onClick={handleCreateOrder}
                        className='px-8 py-2 font-semibold text-gray-100 normal-case rounded-md bg-primary'
                     >
                        Save
                     </LoadingButton>
                  </div>
               </form>

               <Dialog onClose={handleClose} open={open}>
                  <div className='min-w-[320px] w-full max-w-lg px-5 py-10 space-y-6 bg-gray-900 rounded-md col-center'>
                     <div className='w-full'>
                        <Button
                           onClick={handleClose}
                           className='px-4 py-1 text-sm font-semibold text-gray-200 normal-case rounded-md'
                        >
                           Back
                        </Button>
                     </div>
                     <div className='w-20 h-20 bg-gray-700 rounded-full min-w-fit' />
                     <Input
                        label='Product Name'
                        placeholder='Nike Shoes'
                        type='text'
                        value={productName}
                        setValue={setProductName}
                     />
                     <Input
                        label='Quantity'
                        type='number'
                        placeholder='2'
                        value={productQuantity}
                        setValue={setProductQuantity}
                     />
                     <Input
                        label='Price'
                        type='number'
                        placeholder='400'
                        value={productPrice}
                        setValue={setProductPrice}
                     />
                     <Button
                        onClick={handleAddProduct}
                        className='px-6 py-2 text-sm font-semibold text-gray-200 normal-case rounded-md bg-primary'
                     >
                        Add
                     </Button>
                  </div>
               </Dialog>
            </section>
         )}
      </Layout>
   );
};

export default Create;
