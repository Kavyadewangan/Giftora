
import { useState, useEffect } from "react";
import "./ExploreProducts.css";

function ExploreProducts() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch products from backend
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/products"
            );

            const data = await response.json();

            if (response.ok) {
                setProducts(data);
            }

        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="explore-products">

            <h2>Explore Gifts</h2>

            <p className="explore-subtitle">
                Find something special for every occasion.
            </p>

            {loading ? (
                <p>Loading products...</p>
            ) : products.length === 0 ? (
                <p className="empty-products">
                    No products available yet.
                </p>
            ) : (
                <div className="customer-product-grid">

                    {products.map((product) => (

                        <div className="customer-product-card" key={product._id}>

                            <div className="customer-product-image">

                                {product.images && product.images.length > 0 ? (
                                    <img
                                        src={`https://giftora-backend-i5p6.onrender.com/${product.images[0]}`}
                                        alt={product.name}
                                    />
                                ) : (
                                    <div className="no-product-image">
                                        No Image
                                    </div>
                                )}

                            </div>

                            <div className="customer-product-info">

                                <h3>{product.name}</h3>

                                <p className="customer-product-category">
                                    {product.category}
                                </p>

                                <p className="customer-product-description">
                                    {product.description}
                                </p>

                                <h3 className="customer-product-price">
                                    ₹{Number(product.price || 0) +
                                      Number(product.customizationCharge || 0) +
                                      Number(product.materialCharge || 0)}
                                </h3>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default ExploreProducts;
