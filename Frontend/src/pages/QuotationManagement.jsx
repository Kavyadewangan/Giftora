
import { useState, useEffect } from "react";
import "./QuotationManagement.css";

function QuotationManagement() {

    const [quotations, setQuotations] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch quotations
    useEffect(() => {
        fetchQuotations();
    }, []);

    const fetchQuotations = async () => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/quotations"
            );

            const data = await response.json();

            if (response.ok) {
                setQuotations(data);
            }

        } catch (error) {
            console.error("Error fetching quotations:", error);
        }
    };

    // Update quotation
    const updateQuotation = async (id, updates) => {
        try {
            setLoading(true);

            const response = await fetch(
                `http://localhost:5000/api/quotations/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updates)
                }
            );

            const data = await response.json();

            if (response.ok) {
                setQuotations(previous =>
                    previous.map(item =>
                        item._id === id ? data.quotation : item
                    )
                );

                alert("Quotation updated successfully!");
            } else {
                alert(data.message || "Unable to update quotation");
            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="quotation-management">

            <h2>Quotation Management</h2>

            <p className="quotation-subtitle">
                Review customer requests and send your price estimates.
            </p>

            {/* SUMMARY */}

            <div className="quotation-summary">

                <div className="quotation-summary-card">
                    <h3>Total Requests</h3>
                    <h2>{quotations.length}</h2>
                </div>

                <div className="quotation-summary-card">
                    <h3>Pending</h3>
                    <h2>
                        {quotations.filter(item => item.status === "Pending").length}
                    </h2>
                </div>

                <div className="quotation-summary-card">
                    <h3>Quoted</h3>
                    <h2>
                        {quotations.filter(item => item.status === "Quoted").length}
                    </h2>
                </div>

                <div className="quotation-summary-card">
                    <h3>Accepted</h3>
                    <h2>
                        {quotations.filter(item => item.status === "Accepted").length}
                    </h2>
                </div>

            </div>

            <h3 className="quotation-list-heading">
                Customer Requests
            </h3>

            <div className="quotation-list">

                {quotations.map(item => (

                    <div className="quotation-card" key={item._id}>

                        <div className="quotation-card-header">

                            <h3>{item.productName}</h3>

                            <span className={`quotation-status ${item.status.toLowerCase()}`}>
                                {item.status}
                            </span>

                        </div>

                        <div className="quotation-details">

                            <p>
                                <strong>Customer:</strong> {item.customerName}
                            </p>

                            <p>
                                <strong>Quantity:</strong> {item.quantity}
                            </p>

                            <p>
                                <strong>Customization:</strong>{" "}
                                {item.customizationDetails || "None"}
                            </p>

                            <p>
                                <strong>Customer Budget:</strong>{" "}
                                ₹{item.customerBudget}
                            </p>

                        </div>

                        {item.status === "Pending" && (

                            <QuotationForm
                                item={item}
                                loading={loading}
                                onSubmit={updates =>
                                    updateQuotation(item._id, updates)
                                }
                            />

                        )}

                        {item.status !== "Pending" && (
                            <div className="quotation-result">

                                <p>
                                    <strong>Quoted Price:</strong>{" "}
                                    ₹{item.quotedPrice}
                                </p>

                                <p>
                                    <strong>Manufacturing Time:</strong>{" "}
                                    {item.manufacturingDays} days
                                </p>

                            </div>
                        )}

                        {item.status === "Quoted" && (
                            <div className="quotation-actions">

                                <button
                                    disabled={loading}
                                    onClick={() =>
                                        updateQuotation(item._id, {
                                            status: "Accepted"
                                        })
                                    }
                                >
                                    Mark Accepted
                                </button>

                                <button
                                    disabled={loading}
                                    onClick={() =>
                                        updateQuotation(item._id, {
                                            status: "Rejected"
                                        })
                                    }
                                >
                                    Reject
                                </button>

                            </div>
                        )}

                    </div>

                ))}

                {quotations.length === 0 && (
                    <p className="no-quotations">
                        No quotation requests received yet.
                    </p>
                )}

            </div>

        </div>
    );
}

// FORM FOR SENDING QUOTATION

function QuotationForm({ item, loading, onSubmit }) {

    const [price, setPrice] = useState("");
    const [days, setDays] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (Number(price) <= 0 || Number(days) <= 0) {
            alert("Enter a valid price and manufacturing time.");
            return;
        }

        onSubmit({
            quotedPrice: Number(price),
            manufacturingDays: Number(days),
            status: "Quoted"
        });
    };

    return (
        <form className="quotation-form" onSubmit={handleSubmit}>

            <h4>Prepare Quotation</h4>

            <input
                type="number"
                placeholder="Enter your quoted price"
                value={price}
                min="1"
                onChange={e => setPrice(e.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Manufacturing days"
                value={days}
                min="1"
                onChange={e => setDays(e.target.value)}
                required
            />

            <button type="submit" disabled={loading}>
                Send Quotation
            </button>

        </form>
    );
}

export default QuotationManagement;
