
import { useState, useEffect } from "react";
import "./OrderManagement.css";

function OrderManagement() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch all orders
    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/orders"
            );

            const data = await response.json();

            if (response.ok) {
                setOrders(data);
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    };

    // Update order status
    const updateOrderStatus = async (id, status) => {
        try {
            setLoading(true);

            const response = await fetch(
                `https://giftora-backend-i5p6.onrender.com/api/orders/${id}/status`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setOrders(
                    orders.map(item =>
                        item._id === id ? data.order : item
                    )
                );

                alert("Order status updated successfully!");
            } else {
                alert(data.message || "Unable to update order");
            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    // Accept order
    const handleAccept = (id) => {
        updateOrderStatus(id, "Accepted");
    };

    // Reject order
    const handleReject = (id) => {
        if (window.confirm("Are you sure you want to reject this order?")) {
            updateOrderStatus(id, "Rejected");
        }
    };

    return (
        <div className="order-management">

            <h2>Order Management</h2>

            <p className="order-subtitle">
                Manage customer orders and track their progress.
            </p>

            {/* ORDER SUMMARY */}

            <div className="order-summary">

                <div className="order-summary-card">
                    <h3>Total Orders</h3>
                    <h2>{orders.length}</h2>
                </div>

                <div className="order-summary-card">
                    <h3>Pending Orders</h3>
                    <h2>
                        {orders.filter(item => item.status === "Pending").length}
                    </h2>
                </div>

                <div className="order-summary-card">
                    <h3>Accepted Orders</h3>
                    <h2>
                        {orders.filter(item => item.status === "Accepted").length}
                    </h2>
                </div>

                <div className="order-summary-card">
                    <h3>Completed Orders</h3>
                    <h2>
                        {orders.filter(item => item.status === "Delivered").length}
                    </h2>
                </div>

            </div>

            {/* ORDER LIST */}

            <h3 className="order-list-heading">All Orders</h3>

            <div className="orders-list">

                {orders.map((item) => (

                    <div className="order-card" key={item._id}>

                        <div className="order-card-header">
                            <h3>Order #{item._id.slice(-6)}</h3>

                            <span className={`order-status ${item.status?.toLowerCase().replace(/\s+/g, "-")}`}>
                                {item.status}
                            </span>
                        </div>

                        <div className="order-details">

                            <p>
                                <strong>Customer:</strong> {item.customerName}
                            </p>

                            <p>
                                <strong>Product:</strong> {item.productName}
                            </p>

                            <p>
                                <strong>Quantity:</strong> {item.quantity}
                            </p>

                            <p>
                                <strong>Customization:</strong> {item.customization || "None"}
                            </p>

                            <p>
                                <strong>Total Amount:</strong> ₹{item.totalAmount}
                            </p>

                            <p>
                                <strong>Order Date:</strong>{" "}
                                {new Date(item.createdAt).toLocaleDateString()}
                            </p>

                        </div>

                        {/* ORDER ACTIONS */}

                        {item.status === "Pending" && (
                            <div className="order-actions">

                                <button
                                    className="accept-btn"
                                    disabled={loading}
                                    onClick={() => handleAccept(item._id)}
                                >
                                    Accept Order
                                </button>

                                <button
                                    className="reject-btn"
                                    disabled={loading}
                                    onClick={() => handleReject(item._id)}
                                >
                                    Reject Order
                                </button>

                            </div>
                        )}

                        {item.status === "Accepted" && (
                            <button
                                className="production-btn"
                                disabled={loading}
                                onClick={() =>
                                    updateOrderStatus(item._id, "In Production")
                                }
                            >
                                Start Production
                            </button>
                        )}

                        {item.status === "In Production" && (
                            <button
                                className="production-btn"
                                disabled={loading}
                                onClick={() =>
                                    updateOrderStatus(item._id, "Ready for Dispatch")
                                }
                            >
                                Mark Ready for Dispatch
                            </button>
                        )}

                        {item.status === "Ready for Dispatch" && (
                            <button
                                className="production-btn"
                                disabled={loading}
                                onClick={() =>
                                    updateOrderStatus(item._id, "Shipped")
                                }
                            >
                                Mark Shipped
                            </button>
                        )}

                        {item.status === "Shipped" && (
                            <button
                                className="production-btn"
                                disabled={loading}
                                onClick={() =>
                                    updateOrderStatus(item._id, "Delivered")
                                }
                            >
                                Mark Delivered
                            </button>
                        )}

                    </div>

                ))}

                {orders.length === 0 && (
                    <p className="no-orders">
                        No orders received yet.
                    </p>
                )}

            </div>

        </div>
    );
}

export default OrderManagement;
