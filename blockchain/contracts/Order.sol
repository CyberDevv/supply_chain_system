// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    struct Order {
        uint256 orderId;
        string customerName;
        string product;
        uint256 quantity;
        uint256 price;
        string status;
        address createdBy;
    }

    struct Tracking {
        uint256 orderId;
        string status;
        string location;
        uint256 timestamp;
    }

    mapping(uint256 => Order) public orders;
    mapping(uint256 => Tracking[]) public orderTrackings;
    uint256 public orderCount;

    event OrderCreated(
        uint256 orderId,
        string customerName,
        string product,
        uint256 quantity,
        uint256 price,
        string status,
        address createdBy
    );
    event OrderUpdated(uint256 orderId, string status);
    event TrackingUpdated(
        uint256 orderId,
        string status,
        string location,
        uint256 timestamp
    );

    function createOrder(
        string memory _customerName,
        string memory _product,
        uint256 _quantity,
        uint256 _price
    ) public {
        orderCount++;
        orders[orderCount] = Order(
            orderCount,
            _customerName,
            _product,
            _quantity,
            _price,
            "pending",
            msg.sender
        );
        emit OrderCreated(
            orderCount,
            _customerName,
            _product,
            _quantity,
            _price,
            "pending",
            msg.sender
        );
    }

    function updateOrderStatus(uint256 _orderId, string memory _status) public {
        require(_orderId <= orderCount, "Invalid order ID");
        Order storage order = orders[_orderId];
        require(
            order.createdBy == msg.sender,
            "You are not authorized to update this order"
        );
        order.status = _status;
        emit OrderUpdated(_orderId, _status);
    }

    function updateTracking(
        uint256 _orderId,
        string memory _status,
        string memory _location
    ) public {
        uint256 timestamp = block.timestamp;
        orderTrackings[_orderId].push(
            Tracking(_orderId, _status, _location, timestamp)
        );
        emit TrackingUpdated(_orderId, _status, _location, timestamp);
    }

    function getTracking(
        uint256 _orderId
    ) public view returns (Tracking[] memory) {
        return orderTrackings[_orderId];
    }
}
