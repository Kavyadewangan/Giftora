
import { useState, useEffect } from "react";
import "./ServiceAreas.css";

function ServiceAreas() {

    const [areas, setAreas] = useState([]);
    const [loading, setLoading] = useState(false);

    const [area, setArea] = useState({
        city: "",
        state: "",
        pincode: "",
        deliveryCharge: "",
        estimatedDays: ""
    });

    // Fetch service areas
    useEffect(() => {
        fetchAreas();
    }, []);

    const fetchAreas = async () => {
        try {
            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/service-areas"
            );

            const data = await response.json();

            if (response.ok) {
                setAreas(data);
            }
        } catch (error) {
            console.error("Error fetching service areas:", error);
        }
    };

    // Handle input changes
    const handleChange = (e) => {
        setArea({
            ...area,
            [e.target.name]: e.target.value
        });
    };

    // Add service area
    const handleAddArea = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/service-areas",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(area)
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Service area added successfully!");

                setAreas([data.area, ...areas]);

                setArea({
                    city: "",
                    state: "",
                    pincode: "",
                    deliveryCharge: "",
                    estimatedDays: ""
                });
            } else {
                alert(data.message || "Unable to add service area");
            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    // Delete service area
    const handleDeleteArea = async (id) => {

        if (!window.confirm("Are you sure you want to delete this area?")) {
            return;
        }

        try {
            const response = await fetch(
                `https://giftora-backend-i5p6.onrender.com/api/service-areas/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (response.ok) {
                setAreas(areas.filter(item => item._id !== id));
                alert("Service area deleted successfully!");
            } else {
                alert("Unable to delete service area");
            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        }
    };

    return (
        <div className="service-areas">

            <h2>Service Areas</h2>

            <p className="service-subtitle">
                Manage the locations where your business delivers products.
            </p>

            {/* ADD SERVICE AREA FORM */}

            <form className="service-form" onSubmit={handleAddArea}>

                <h3>Add New Service Area</h3>

                <div className="service-form-grid">

                    <div className="service-field">
                        <label>City</label>
                        <input
                            type="text"
                            name="city"
                            value={area.city}
                            onChange={handleChange}
                            placeholder="Enter city"
                            required
                        />
                    </div>

                    <div className="service-field">
                        <label>State</label>
                        <input
                            type="text"
                            name="state"
                            value={area.state}
                            onChange={handleChange}
                            placeholder="Enter state"
                            required
                        />
                    </div>

                    <div className="service-field">
                        <label>PIN Code</label>
                        <input
                            type="text"
                            name="pincode"
                            value={area.pincode}
                            onChange={handleChange}
                            placeholder="Enter 6-digit PIN code"
                            pattern="[0-9]{6}"
                            maxLength="6"
                            required
                        />
                    </div>

                    <div className="service-field">
                        <label>Delivery Charge (₹)</label>
                        <input
                            type="number"
                            name="deliveryCharge"
                            value={area.deliveryCharge}
                            onChange={handleChange}
                            placeholder="Enter delivery charge"
                            min="0"
                            required
                        />
                    </div>

                    <div className="service-field">
                        <label>Estimated Delivery Time (Days)</label>
                        <input
                            type="number"
                            name="estimatedDays"
                            value={area.estimatedDays}
                            onChange={handleChange}
                            placeholder="Enter number of days"
                            min="1"
                            required
                        />
                    </div>

                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Service Area"}
                </button>

            </form>

            {/* SERVICE AREAS LIST */}

            <h3 className="service-heading">Your Service Areas</h3>

            <div className="service-grid">

                {areas.map((item) => (

                    <div className="service-card" key={item._id}>

                        <h3>{item.city}, {item.state}</h3>

                        <p>PIN Code: {item.pincode}</p>

                        <p>Delivery Charge: ₹{item.deliveryCharge}</p>

                        <p>Estimated Delivery: {item.estimatedDays} days</p>

                        <button
                            onClick={() => handleDeleteArea(item._id)}
                        >
                            Remove Area
                        </button>

                    </div>

                ))}

                {areas.length === 0 && (
                    <p>No service areas added yet.</p>
                )}

            </div>

        </div>
    );
}

export default ServiceAreas;
