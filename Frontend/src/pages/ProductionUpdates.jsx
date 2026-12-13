
import { useState, useEffect } from "react";
import "./ProductionUpdates.css";

function ProductionUpdates() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetch("https://giftora-backend-i5p6.onrender.com/api/orders")
            .then(res => res.json())
            .then(data => setOrders(data))
            .catch(err => console.log(err));
    }, []);

const updateProductionStatus = async (id, status) => {
    try {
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

        if (!response.ok) {
            throw new Error("Failed to update production status");
        }

        const updatedOrder = await response.json();

        setOrders(prev =>
            prev.map(order =>
                order._id === id ? updatedOrder : order
            )
        );

    } catch (error) {
        console.log(error);
        alert("Could not update production status.");
    }
};

    return (
        <div className="production-updates">
            <h2>Production Updates</h2>
            <p>Track and update the progress of customer orders.</p>

            {orders.length === 0 ? (
                <div className="empty-production">
                    <h3>No orders available</h3>
                    <p>Orders will appear here once customers place them.</p>
                </div>
            ) : (
                <div className="production-list">
                    {orders.map(order => (
                        <div className="production-card" key={order._id}>
                            <h3>{order.productName}</h3>
                            <p>Customer: {order.customerName}</p>
                            <p>Quantity: {order.quantity}</p>
                            <p>Current Status: {order.status}</p>


{order.status === "Pending" || order.status === "Rejected" ? (
    <p className="production-message">
        {order.status === "Pending"
            ? "Accept this order first in Order Management."
            : "This order has been rejected."}
    </p>
) : (
    <div className="production-controls">
        <label>Update Production Status</label>

        <select
            value={order.status}
            onChange={(e) =>
                updateProductionStatus(order._id, e.target.value)
            }
        >
            <option value="Accepted">Accepted</option>
            <option value="In Production">In Production</option>
            <option value="Ready for Dispatch">Ready for Dispatch</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
        </select>
    </div>
)}


                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductionUpdates;
