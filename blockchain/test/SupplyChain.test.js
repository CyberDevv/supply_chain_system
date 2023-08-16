const { expect } = require('chai');

describe('SupplyChain', function () {
   let supplyChain;
   let _owner;

   beforeEach(async function () {
      const SupplyChain = await hre.ethers.getContractFactory('SupplyChain');
      supplyChain = await SupplyChain.deploy();

      const [owner] = await ethers.getSigners();
      _owner = owner;
   });

   it('should create an order', async function () {
      const orderId = '123';
      const product = 'Product 1';
      const quantity = 10;
      const price = 100;
      const status = 'Pending';

      await supplyChain.createOrder(orderId, product, quantity, price, status);

      const order = await supplyChain.orders(orderId);
      expect(order.orderId).to.equal(orderId);
      expect(order.product).to.equal(product);
      expect(order.quantity).to.equal(quantity);
      expect(order.price).to.equal(price);
      expect(order.status).to.equal(status);
      expect(order.createdBy).to.equal(_owner.address);
   });

   it('should update an order status', async function () {
      const orderId = '123';
      const initialStatus = 'Pending';
      const newStatus = 'Completed';

      await supplyChain.createOrder(
         orderId,
         'Product 1',
         10,
         100,
         initialStatus
      );
      await supplyChain.updateOrderStatus(orderId, newStatus);

      const order = await supplyChain.orders(orderId);
      expect(order.status).to.equal(newStatus);
   });

   it('should update tracking information', async function () {
      const orderId = '123';
      const status = 'In Transit';
      const location = 'Warehouse A';

      await supplyChain.createOrder(orderId, 'Product 1', 10, 100, 'Pending');
      await supplyChain.updateTracking(orderId, status, location);

      const tracking = await supplyChain.getTracking(orderId);
      expect(tracking.length).to.equal(1);
      expect(tracking[0].orderId).to.equal(orderId);
      expect(tracking[0].status).to.equal(status);
      expect(tracking[0].location).to.equal(location);
   });

   it('should return tracking information for an order', async function () {
      const orderId = '123';
      const status = 'In Transit';
      const location = 'Warehouse A';

      await supplyChain.createOrder(orderId, 'Product 1', 10, 100, 'Pending');
      await supplyChain.updateTracking(orderId, status, location);

      const tracking = await supplyChain.getTracking(orderId);
      expect(tracking.length).to.equal(1);
      expect(tracking[0].orderId).to.equal(orderId);
      expect(tracking[0].status).to.equal(status);
      expect(tracking[0].location).to.equal(location);
   });

});
