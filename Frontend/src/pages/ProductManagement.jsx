
import { useState, useEffect } from "react";
import "./ProductManagement.css";

function ProductManagement() {

    const [products, setProducts] = useState([]);
    const [producerId, setProducerId] = useState("");
    const [loading, setLoading] = useState(false);

    const [product, setProduct] = useState({
    name: "",
    category: "",
    description: "",
    customization: "",
    price: "",
    customizationCharge: "",
    materialCharge: ""
});

    const [images, setImages] = useState([]);

    // FETCH PRODUCTS FROM DATABASE
    useEffect(() => {
          const fetchProducer = async () => {
    try {
        const response = await fetch(
            "https://giftora-backend-i5p6.onrender.com/api/business"
        );

        if (!response.ok) {
            throw new Error("Could not fetch producer profile");
        }

        const data = await response.json();

        setProducerId(data._id);

    } catch (error) {
        console.error("Error fetching producer:", error);
    }
};

fetchProducer();
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    "https://giftora-backend-i5p6.onrender.com/api/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setProducts(data);

            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };

        fetchProducts();

    }, []);

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    // HANDLE IMAGE UPLOAD
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);

        const newImages = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file)
        }));

        setImages((previous) => [...previous, ...newImages]);
    };

    // ADD PRODUCT TO DATABASE
    const handleAddProduct = async (e) => {

        e.preventDefault();

        if (images.length > 10) {
            alert("You can upload a maximum of 10 images.");
            return;
        }

        setLoading(true);

        try {

            const formData = new FormData();
            if (!producerId) {
    alert("Producer profile not found. Please save your business profile first.");
    setLoading(false);
    return;
}

formData.append("producerId", producerId);
            formData.append("name", product.name);
            formData.append("category", product.category);
            formData.append("description", product.description);
            formData.append("customization", product.customization);
            formData.append("price", product.price);
            formData.append("customizationCharge", product.customizationCharge || 0);
            formData.append("materialCharge", product.materialCharge || 0);

            images.forEach((image) => {
                formData.append("images", image.file);
            });

            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/products",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add product");
            }

            // Add newly saved product to the gallery
            setProducts((previous) => [
                data.product,
                ...previous
            ]);

            setProduct({
    name: "",
    category: "",
    description: "",
    customization: "",
    price: "",
    customizationCharge: "",
    materialCharge: ""
});

            // Clear image previews
            images.forEach((image) => {
                URL.revokeObjectURL(image.preview);
            });

            setImages([]);

            e.target.reset();

            alert("Product added successfully!");

        } catch (error) {

            console.error("Error adding product:", error);
            alert(error.message || "Could not add product.");

        } finally {
            setLoading(false);
        }
    };
    const finalPrice =
    Number(product.price || 0) +
    Number(product.customizationCharge || 0) +
    Number(product.materialCharge || 0);
    return (
        <div className="product-management">

            <div className="product-heading">
                <div>
                    <h2>Product Management</h2>
                    <p>Add and manage products in your Giftora store.</p>
                </div>
            </div>

            {/* ADD PRODUCT FORM */}

            <div className="add-product-box">

                <h3>Add New Product</h3>

                <form onSubmit={handleAddProduct}>

                    <div className="product-form-grid">

                        <div className="product-field">
                            <label>Product Name</label>
                            <input
                                name="name"
                                value={product.name}
                                onChange={handleChange}
                                placeholder="Example: Customized Gift Box"
                                required
                            />
                        </div>

                        <div className="product-field">
                            <label>Product Category</label>

                            <select
                                name="category"
                                value={product.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select category</option>
                                <option value="Personalized Gifts">Personalized Gifts</option>
                                <option value="Handmade Gifts">Handmade Gifts</option>
                                <option value="Home Decor">Home Decor</option>
                                <option value="Jewellery">Jewellery</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Accessories">Accessories</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="product-field full-width">
                            <label>Product Description</label>
                            <textarea
                                name="description"
                                value={product.description}
                                onChange={handleChange}
                                placeholder="Describe your product..."
                                rows="4"
                                required
                            />
                        </div>

                        <div className="product-field">
                            <label>Customization Options</label>
                            <input
                                name="customization"
                                value={product.customization}
                                onChange={handleChange}
                                placeholder="Example: Name, colour, photo"
                            />
                        </div>

                        <div className="product-field">
                            <label>Base Price (₹)</label>
                            <input
                                type="number"
                                name="price"
                                value={product.price}
                                onChange={handleChange}
                                placeholder="Enter price"
                                min="0"
                                required
                            />
                        </div>
                        
<div className="product-field">
    <label>Customization Charge (₹)</label>
    <input
        type="number"
        name="customizationCharge"
        value={product.customizationCharge}
        onChange={handleChange}
        placeholder="Enter customization charge"
        min="0"
    />
</div>

<div className="product-field">
    <label>Additional Material Charge (₹)</label>
    <input
        type="number"
        name="materialCharge"
        value={product.materialCharge}
        onChange={handleChange}
        placeholder="Enter material charge"
        min="0"
    />
</div>

                    </div>
                      <div className="final-price-preview">
    <h3>Final Product Price</h3>
    <h2>₹{finalPrice}</h2>
</div>
                    {/* IMAGE UPLOAD */}

                    <div className="product-image-upload">

                        <label>Upload Product Pictures</label>

                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageChange}
                        />

                        <p>You can upload a maximum of 10 images.</p>

                        <div className="product-image-preview">

                            {images.map((image, index) => (
                                <img
                                    key={index}
                                    src={image.preview}
                                    alt={`Product ${index + 1}`}
                                />
                            ))}

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="add-product-btn"
                        disabled={loading}
                    >
                        {loading ? "Adding Product..." : "+ Add Product"}
                    </button>

                </form>

            </div>

            {/* PRODUCT GALLERY */}

            <div className="product-gallery">

                <h3>Your Products ({products.length})</h3>

                {products.length === 0 ? (

                    <p className="empty-products">
                        No products added yet. Start adding your products!
                    </p>

                ) : (

                    <div className="product-list">

                        {products.map((item) => (

                            <div className="product-card" key={item._id}>

                                {item.images && item.images.length > 0 ? (

                                    <img
                                        src={`https://giftora-backend-i5p6.onrender.com${item.images[0]}`}
                                        alt={item.name}
                                    />

                                ) : (

                                    <div className="no-product-image">
                                        🎁
                                    </div>

                                )}

                                <div className="product-card-content">

                                    <h4>{item.name}</h4>

                                    <p>{item.category}</p>

                                    <p>{item.description}</p>

                                   <div className="product-pricing">
    <p>Base Price: ₹{item.price}</p>

    <p>Customization: ₹{item.customizationCharge || 0}</p>

    <p>Additional Material: ₹{item.materialCharge || 0}</p>

    <h3>
        Final Price: ₹
        {
            Number(item.price) +
            Number(item.customizationCharge || 0) +
            Number(item.materialCharge || 0)
        }
    </h3>
</div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default ProductManagement;
