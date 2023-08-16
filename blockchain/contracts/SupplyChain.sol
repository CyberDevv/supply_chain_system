// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    struct Order {
        string orderId;
        string product;
        uint256 quantity;
        uint256 price;
        string status;
        address createdBy;
    }

    struct Tracking {
        string orderId;
        string status;
        string location;
        uint256 timestamp;
    }

    mapping(string => Order) public orders;
    mapping(string => Tracking[]) public orderTrackings;
    uint256 public orderCount;

    event OrderCreated(
        string orderId,
        string product,
        uint256 quantity,
        uint256 price,
        string status,
        address createdBy
    );
    event OrderUpdated(string orderId, string status);
    event TrackingUpdated(
        string orderId,
        string status,
        string location,
        uint256 timestamp
    );

    function createOrder(
        string memory _orderId,
        string memory _product,
        uint256 _quantity,
        uint256 _price,
        string memory _status
    ) public {
        orders[_orderId] = Order(
            _orderId,
            _product,
            _quantity,
            _price,
            _status,
            msg.sender
        );
        emit OrderCreated(
            _orderId,
            _product,
            _quantity,
            _price,
            _status,
            msg.sender
        );
    }

    function updateOrderStatus(string memory _orderId, string memory _status) public {
        // require(_orderId <= orderCount, "Invalid order ID");
        Order storage order = orders[_orderId];
        require(
            order.createdBy == msg.sender,
            "You are not authorized to update this order"
        );
        order.status = _status;
        emit OrderUpdated(_orderId, _status);
    }

    function updateTracking(
        string memory _orderId,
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
        string memory _orderId
    ) public view returns (Tracking[] memory) {
        return orderTrackings[_orderId];
    }
}
