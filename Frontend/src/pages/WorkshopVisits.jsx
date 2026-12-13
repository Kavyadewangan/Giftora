
import { useState, useEffect } from "react";
import "./WorkshopVisits.css";

function WorkshopVisits() {
    const [visits, setVisits] = useState([]);

    useEffect(() => {
        fetch("https://giftora-backend-i5p6.onrender.com/api/workshop-visits")
            .then(res => res.json())
            .then(data => setVisits(data))
            .catch(err => console.log(err));
    }, []);
    const updateStatus = async (id, status) => {
    try {
        const response = await fetch(
            `https://giftora-backend-i5p6.onrender.com/api/workshop-visits/${id}/status`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ status })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update visit status");
        }

        const updatedVisit = await response.json();

        setVisits(prev =>
            prev.map(visit =>
                visit._id === id ? updatedVisit : visit
            )
        );
    } catch (error) {
        console.log(error);
        alert("Could not update visit status.");
    }
};
    return (
        <div className="workshop-visits">
            <h2>Workshop Visits</h2>
            <p>Manage customer requests to visit your workshop.</p>

            {visits.length === 0 ? (
                <div className="empty-visits">
                    <h3>No visit requests yet</h3>
                    <p>Customer workshop visit requests will appear here.</p>
                </div>
            ) : (
                <div className="visits-list">
                    {visits.map(visit => (
                        <div className="visit-card" key={visit._id}>
                            <h3>{visit.customerName}</h3>
                            <p>Date: {visit.visitDate}</p>
                            <p>Time: {visit.visitTime}</p>
                            <p>Purpose: {visit.purpose}</p>
                            <p>Status: {visit.status}</p>
                            {visit.status === "Pending" && (
    <div className="visit-actions">
        <button
            onClick={() => updateStatus(visit._id, "Accepted")}
        >
            Accept
        </button>

        <button
            onClick={() => updateStatus(visit._id, "Rejected")}
        >
            Reject
        </button>
    </div>
)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default WorkshopVisits;
