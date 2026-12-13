
import { useState, useEffect } from "react";
import "./MaterialsStock.css";

function MaterialsStock() {
    const [materials, setMaterials] = useState([]);

    const [material, setMaterial] = useState({
        name: "",
        category: "",
        quantity: "",
        unit: "pieces",
        lowStockThreshold: ""
    });

    // FETCH MATERIALS FROM DATABASE
    useEffect(() => {
        fetch("https://giftora-backend-i5p6.onrender.com/api/materials")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch materials");
                }
                return response.json();
            })
            .then((data) => {
                setMaterials(data);
            })
            .catch((error) => {
                console.error("Error fetching materials:", error);
            });
    }, []);
    
// UPDATE STOCK QUANTITY
const updateStock = async (item, amount) => {
    const newQuantity = item.quantity + amount;

    if (newQuantity < 0) {
        alert("Not enough stock available!");
        return;
    }

    try {
        const response = await fetch(
            `https://giftora-backend-i5p6.onrender.com/api/materials/${item._id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    quantity: newQuantity
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to update stock");
        }

        setMaterials((previousMaterials) =>
            previousMaterials.map((material) =>
                material._id === item._id
                    ? data.material
                    : material
            )
        );

    } catch (error) {
        console.error("Stock update error:", error);
        alert(error.message);
    }
};

// ADD STOCK
const handleAddStock = (item) => {
    const amount = Number(prompt("Enter quantity to add:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid positive quantity.");
        return;
    }

    updateStock(item, amount);
};

// USE STOCK
const handleUseStock = (item) => {
    const amount = Number(prompt("Enter quantity used:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid positive quantity.");
        return;
    }

    updateStock(item, -amount);
};

const handleDeleteMaterial = async (item) => {
    const confirmDelete = window.confirm(
        `Are you sure you want to delete ${item.name}?`
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(
            `https://giftora-backend-i5p6.onrender.com/api/materials/${item._id}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to delete material");
        }

        setMaterials((previousMaterials) =>
            previousMaterials.filter(
                (material) => material._id !== item._id
            )
        );

        alert("Material deleted successfully!");

    } catch (error) {
        console.error("Delete error:", error);
        alert(error.message);
    }
};


    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setMaterial({
            ...material,
            [e.target.name]: e.target.value
        });
    };

    // ADD MATERIAL TO DATABASE
    const handleAddMaterial = async (e) => {
        e.preventDefault();

        if (!material.name.trim() || material.quantity === "") {
            alert("Please enter material name and quantity.");
            return;
        }

        const newMaterial = {
            ...material,
            name: material.name.trim(),
            quantity: Number(material.quantity),
            lowStockThreshold: Number(material.lowStockThreshold || 0)
        };

        try {
            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/materials",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(newMaterial)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add material");
            }

            setMaterials((previousMaterials) => [
                data.material,
                ...previousMaterials
            ]);

            setMaterial({
                name: "",
                category: "",
                quantity: "",
                unit: "pieces",
                lowStockThreshold: ""
            });

            alert("Material added successfully!");

        } catch (error) {
            console.error("Error adding material:", error);
            alert(error.message);
        }
    };

    return (
        <div className="materials-container">

            <div className="materials-heading">
                <h2>Materials & Stock</h2>
                <p>Keep track of the materials used in your products.</p>
            </div>

            <form className="material-form" onSubmit={handleAddMaterial}>
                <h3>Add New Material</h3>

                <input
                    type="text"
                    name="name"
                    placeholder="Material name (e.g. Wood, Resin)"
                    value={material.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category (e.g. Raw Material)"
                    value={material.category}
                    onChange={handleChange}
                />

                <div className="material-row">
                    <input
                        type="number"
                        name="quantity"
                        placeholder="Available quantity"
                        min="0"
                        value={material.quantity}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="unit"
                        value={material.unit}
                        onChange={handleChange}
                    >
                        <option value="pieces">Pieces</option>
                        <option value="kg">Kg</option>
                        <option value="g">Grams</option>
                        <option value="litres">Litres</option>
                        <option value="metres">Metres</option>
                        <option value="sheets">Sheets</option>
                    </select>
                </div>

                <input
                    type="number"
                    name="lowStockThreshold"
                    placeholder="Low stock alert level"
                    min="0"
                    value={material.lowStockThreshold}
                    onChange={handleChange}
                />

                <button type="submit">Add Material</button>
            </form>

            <div className="materials-list">
                <h3>Your Materials ({materials.length})</h3>

                {materials.length === 0 ? (
                    <p>No materials added yet.</p>
                ) : (
                    <div className="materials-grid">
                        {materials.map((item) => (
                            <div className="material-card" key={item._id}>
                                <h3>{item.name}</h3>
                                <p>{item.category || "Uncategorized"}</p>

                                <h2>
                                    {item.quantity} {item.unit}
                                </h2>

                                {item.quantity <= item.lowStockThreshold ? (
                                    <span className="low-stock">
                                        Low Stock
                                    </span>
                                ) : (
                                    <span className="in-stock">
                                        In Stock
                                    </span>
                                )}
                                <div className="stock-buttons">
    <button onClick={() => handleAddStock(item)}>
        + Add Stock
    </button>

    <button onClick={() => handleUseStock(item)}>
        - Use Stock
    </button>
</div>
<button
    className="delete-material"
    onClick={() => handleDeleteMaterial(item)}
>
    Delete Material
</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default MaterialsStock;
