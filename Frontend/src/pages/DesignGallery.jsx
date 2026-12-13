
import { useState, useEffect } from "react";
import "./DesignGallery.css";

function DesignGallery() {

    const [designs, setDesigns] = useState([]);
    const [loading, setLoading] = useState(false);

    const [design, setDesign] = useState({
        name: "",
        category: "",
        description: ""
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    // Fetch designs
    useEffect(() => {
        fetchDesigns();
    }, []);

    const fetchDesigns = async () => {
        try {
            const response = await fetch("https://giftora-backend-i5p6.onrender.com/api/designs");
            const data = await response.json();

            if (response.ok) {
                setDesigns(data);
            }
        } catch (error) {
            console.error("Error fetching designs:", error);
        }
    };

    // Handle text fields
    const handleChange = (e) => {
        setDesign({
            ...design,
            [e.target.name]: e.target.value
        });
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const selectedImage = e.target.files[0];

        if (selectedImage) {
            setImage(selectedImage);
            setPreview(URL.createObjectURL(selectedImage));
        }
    };

    // Add design
    const handleAddDesign = async (e) => {
        e.preventDefault();

        if (!image) {
            alert("Please upload a design image");
            return;
        }

        const formData = new FormData();

        formData.append("name", design.name);
        formData.append("category", design.category);
        formData.append("description", design.description);
        formData.append("image", image);

        try {
            setLoading(true);

            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/designs",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Design added successfully!");

                setDesigns([data.design, ...designs]);

                setDesign({
                    name: "",
                    category: "",
                    description: ""
                });

                setImage(null);
                setPreview("");
                e.target.reset();
            } else {
                alert(data.message || "Error adding design");
            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    // Delete design
    const handleDeleteDesign = async (id) => {

        if (!window.confirm("Are you sure you want to delete this design?")) {
            return;
        }

        try {
            const response = await fetch(
                `https://giftora-backend-i5p6.onrender.com/api/designs/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (response.ok) {
                setDesigns(designs.filter(item => item._id !== id));
                alert("Design deleted successfully!");
            } else {
                alert("Unable to delete design");
            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        }
    };

    return (
        <div className="design-gallery">

            <h2>Design Gallery</h2>
            <p className="design-subtitle">
                Upload and manage your custom design templates.
            </p>

            {/* ADD DESIGN FORM */}

            <form className="design-form" onSubmit={handleAddDesign}>

                <h3>Add New Design</h3>

                <div className="design-field">
                    <label>Design Name</label>
                    <input
                        type="text"
                        name="name"
                        value={design.name}
                        onChange={handleChange}
                        placeholder="Enter design name"
                        required
                    />
                </div>

                <div className="design-field">
                    <label>Category</label>
                    <select
                        name="category"
                        value={design.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Wedding">Wedding</option>
                        <option value="Festival">Festival</option>
                        <option value="Couple">Couple</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="design-field">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={design.description}
                        onChange={handleChange}
                        placeholder="Describe your design"
                    />
                </div>

                <div className="design-field">
                    <label>Upload Design Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        required
                    />
                </div>

                {preview && (
                    <div className="design-preview">
                        <img src={preview} alt="Design preview" />
                    </div>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Uploading..." : "Add Design"}
                </button>

            </form>

            {/* DESIGN GALLERY */}

            <h3 className="gallery-heading">Your Designs</h3>

            <div className="design-grid">

                {designs.map((item) => (
                    <div className="design-card" key={item._id}>

                        <img
                            src={`https://giftora-backend-i5p6.onrender.com${item.image}`}
                            alt={item.name}
                        />

                        <div className="design-card-content">

                            <h3>{item.name}</h3>

                            <span>{item.category}</span>

                            <p>{item.description}</p>

                            <button
                                onClick={() => handleDeleteDesign(item._id)}
                            >
                                Delete Design
                            </button>

                        </div>

                    </div>
                ))}

                {designs.length === 0 && (
                    <p>No designs uploaded yet.</p>
                )}

            </div>

        </div>
    );
}

export default DesignGallery;
