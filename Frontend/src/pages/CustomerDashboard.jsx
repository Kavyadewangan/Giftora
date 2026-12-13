
import { useState, useEffect } from "react";
import "./CustomerDashboard.css";

function CustomerDashboard() {
const orderStatuses = [
    "Pending",
    "Accepted",
    "In Production",
    "Ready for Dispatch",
    "Shipped",
    "Delivered"
];
    const [activePage, setActivePage] = useState("Home");
    const [producers, setProducers] = useState([]);
    const [selectedProducer, setSelectedProducer] = useState(null);
const [producerProducts, setProducerProducts] = useState([]);
const [selectedProduct, setSelectedProduct] = useState(null);
const [uploadedImage, setUploadedImage] = useState(null);
const [customerName, setCustomerName] = useState(
    localStorage.getItem("customerName") || ""
);
const [myOrders, setMyOrders] = useState([]);
const [myQuotations, setMyQuotations] = useState([]);
const [conversations, setConversations] = useState([]);
const [selectedConversation, setSelectedConversation] = useState(null);
const [messageSubject, setMessageSubject] = useState("");
const [messageText, setMessageText] = useState("");
const [replyText, setReplyText] = useState("");
const [quotationForm, setQuotationForm] = useState({
    productName: "",
    quantity: 1,
    customizationDetails: "",
    customerBudget: ""
});
const estimatedPrice = selectedProduct
    ? Number(selectedProduct.price) +
      Number(selectedProduct.customizationCharge || 0) +
      Number(selectedProduct.materialCharge || 0)
    : 0;
const [customization, setCustomization] = useState({
    color: "",
    size: "",
    material: "",
    design: ""
});
const fetchMyOrders = async () => {
    try {
        const response = await fetch(
            "https://giftora-backend-i5p6.onrender.com/api/orders"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch orders");
        }

        const data = await response.json();

        setMyOrders(
            data.filter(order => order.customerName === customerName)
        );

    } catch (error) {
        console.error("Error fetching orders:", error);
    }
};

const fetchMyQuotations = async () => {
    try {
        const response = await fetch("https://giftora-backend-i5p6.onrender.com/api/quotations");

        if (!response.ok) {
            throw new Error("Failed to fetch quotations");
        }

        const data = await response.json();

        setMyQuotations(
            data.filter(q => q.customerName === customerName)
        );
    } catch (error) {
        console.error("Error fetching quotations:", error);
    }
};

const fetchMyConversations = async () => {
    try {
        const response = await fetch("https://giftora-backend-i5p6.onrender.com/api/messages");
        const data = await response.json();

        if (!response.ok) {
            throw new Error("Failed to fetch messages");
        }

        setConversations(
            data.filter(item => item.customerName === customerName)
        );
    } catch (error) {
        console.error("Error fetching conversations:", error);
    }
};

const handleStartConversation = async () => {
    if (!customerName.trim() || !selectedProducer ||
        !messageSubject.trim() || !messageText.trim()) {
        alert("Please fill in all message details.");
        return;
    }

    try {
        const response = await fetch("https://giftora-backend-i5p6.onrender.com/api/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                customerName,
                producerName: selectedProducer.businessName,
                subject: messageSubject,
                text: messageText
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to start conversation");
        }

        setMessageSubject("");
        setMessageText("");
        await fetchMyConversations();
        setSelectedConversation(data.conversation);

        alert("Message sent successfully!");
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
};

const handleSendReply = async () => {
    if (!replyText.trim() || !selectedConversation) return;

    try {
        const response = await fetch(
            `https://giftora-backend-i5p6.onrender.com/api/messages/${selectedConversation._id}/reply`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sender: "Customer",
                    text: replyText
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to send message");
        }

        setSelectedConversation(data.conversation);
        setReplyText("");
        await fetchMyConversations();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
};

const handleSubmitQuotation = async () => {
    if (!customerName.trim() || !quotationForm.productName.trim()) {
        alert("Please enter your name and product name.");
        return;
    }

    try {
        const response = await fetch("https://giftora-backend-i5p6.onrender.com/api/quotations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                customerName,
                productName: quotationForm.productName,
                quantity: Number(quotationForm.quantity),
                customizationDetails: quotationForm.customizationDetails,
                customerBudget: Number(quotationForm.customerBudget) || 0
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Quotation request failed");
        }

        alert("Quotation request submitted successfully!");

        setQuotationForm({
            productName: "",
            quantity: 1,
            customizationDetails: "",
            customerBudget: ""
        });

        await fetchMyQuotations();
    } catch (error) {
        console.error("Quotation error:", error);
        alert(error.message);
    }
};

const handleQuotationDecision = async (id, status) => {
    try {
        const response = await fetch(
            `https://giftora-backend-i5p6.onrender.com/api/quotations/${id}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update quotation");
        }

        await fetchMyQuotations();
        alert(`Quotation ${status.toLowerCase()} successfully!`);
    } catch (error) {
        console.error("Quotation decision error:", error);
        alert(error.message);
    }
};

const handlePlaceOrder = async () => {
    if (!selectedProduct) {
        alert("Please select a product first.");
        return;
    }
    if (!customerName.trim()) {
    alert("Please enter your name.");
    return;
}
    const formData = new FormData();
formData.append("customerName", customerName);
    formData.append("productName", selectedProduct.name);
    formData.append("quantity", 1);
    formData.append("totalAmount", estimatedPrice);

    formData.append(
        "customizationDetails",
        JSON.stringify(customization)
    );

    if (uploadedImage) {
        formData.append("uploadedImage", uploadedImage);
    }

    try {
        const response = await fetch(
            "https://giftora-backend-i5p6.onrender.com/api/orders",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Order submission failed");
        }

        await fetchMyOrders();
setActivePage("My Orders");

    } catch (error) {
        console.error("Order submission error:", error);
        alert(error.message);
    }
};
const fetchProducerProducts = async (producer) => {
    try {
        const response = await fetch(
            `https://giftora-backend-i5p6.onrender.com/api/products/producer/${producer._id}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch producer products");
        }

        const data = await response.json();

        setSelectedProducer(producer);
        setProducerProducts(data);
        setActivePage("Producer Store");
    } catch (error) {
        console.error("Error fetching producer products:", error);
        alert("Could not load this producer's products.");
    }
};
    useEffect(() => {
    fetch("https://giftora-backend-i5p6.onrender.com/api/business")
        .then(res => {
            if (!res.ok) {
                throw new Error("Failed to fetch producer");
            }
            return res.json();
        })
       .then(data => {
    console.log("Producer data:", data);
    setProducers([data]);
})
        .catch(err => console.log(err));
}, []);
    const menuItems = [
        "Home",
        "Explore Producers",
        "My Orders",
        "My Quotations",
        "Messages",
        "Favourites",
        "Workshop Visits",
        "My Reviews",
        "My Profile"
    ];

    return (
        <div className="customer-dashboard">

            <aside className="customer-sidebar">

                <h2>Giftora</h2>

                <p>Customer Panel</p>

                <nav>
                    {menuItems.map(item => (
                        <button
                            key={item}
                            className={activePage === item ? "active" : ""}
                            onClick={() => {
    setActivePage(item);

    if (item === "My Orders") {
        fetchMyOrders();
    }

    if (item === "My Quotations") {
        fetchMyQuotations();
    }
    if (item === "Messages") {
    fetchMyConversations();
}
}}
                        >
                            {item}
                        </button>
                    ))}
                </nav>

            </aside>

            <main className="customer-main">

                <h1>{activePage}</h1>
               {activePage === "Producer Store" && selectedProducer && (
    <div>
        <div className="producer-store">
            <h2>{selectedProducer.businessName}</h2>
            <p>{selectedProducer.description}</p>
        </div>

        <h3>Available Products</h3>

        {producerProducts.length === 0 ? (
            <p>This producer has not added any products yet.</p>
        ) : (
            <div className="producer-list">
                {producerProducts.map(product => (
                    <div className="producer-card" key={product._id}>
                        {product.images && product.images.length > 0 && (
                            <img
                                src={`https://giftora-backend-i5p6.onrender.com${product.images[0]}`}
                                alt={product.name}
                            />
                        )}

                        <h2>{product.name}</h2>
                        <p>{product.description}</p>
                        <p><strong>Category:</strong> {product.category}</p>
                        <p><strong>Price:</strong> ₹{product.price}</p>
                        <p><strong>Customization:</strong> {product.customization || "Not specified"}</p>
                        <button onClick={() => {
    setSelectedProduct(product);
    setActivePage("Customize Product");
}}>
    Customize Product
</button>
                    </div>
                ))}
            </div>
        )}
    </div>
)}
{activePage === "Customize Product" && selectedProduct && (
    <div className="producer-store">
        <h2>Customize Your Product</h2>

        <h3>{selectedProduct.name}</h3>

        <p>{selectedProduct.description}</p>

        <p><strong>Category:</strong> {selectedProduct.category}</p>

        <p><strong>Base Price:</strong> ₹{selectedProduct.price}</p>
        <div>
    <label>Customer Name</label>
    <input
        type="text"
        placeholder="Enter your name"
        value={customerName}
       onChange={(e) => {
    setCustomerName(e.target.value);
    localStorage.setItem("customerName", e.target.value);
}}
    />
</div>  
        <label>Choose Colour:</label>

<select
    value={customization.color}
    onChange={(e) =>
        setCustomization({
            ...customization,
            color: e.target.value
        })
    }
>
    <option value="">Select Colour</option>
    <option value="Red">Red</option>
    <option value="Blue">Blue</option>
    <option value="Black">Black</option>
    <option value="White">White</option>
    <option value="Pink">Pink</option>
</select>
<label>Choose Size:</label>

<select
    value={customization.size}
    onChange={(e) =>
        setCustomization({
            ...customization,
            size: e.target.value
        })
    }
>
    <option value="">Select Size</option>
    <option value="Small">Small</option>
    <option value="Medium">Medium</option>
    <option value="Large">Large</option>
    <option value="XL">XL</option>
</select>
<label>Choose Material:</label>

<select
    value={customization.material}
    onChange={(e) =>
        setCustomization({
            ...customization,
            material: e.target.value
        })
    }
>
    <option value="">Select Material</option>
    <option value="Cotton">Cotton</option>
    <option value="Wood">Wood</option>
    <option value="Metal">Metal</option>
    <option value="Acrylic">Acrylic</option>
    <option value="Ceramic">Ceramic</option>
</select>
<label>Choose Design:</label>

<select
    value={customization.design}
    onChange={(e) =>
        setCustomization({
            ...customization,
            design: e.target.value
        })
    }
>
    <option value="">Select Design</option>
    <option value="Floral">Floral</option>
    <option value="Minimal">Minimal</option>
    <option value="Traditional">Traditional</option>
    <option value="Modern">Modern</option>
    <option value="Custom">Custom Design</option>
</select>
<label>Upload Your Photo or Artwork:</label>

<input
    type="file"
    accept="image/*"
    onChange={(e) => setUploadedImage(e.target.files[0])}
/>
{uploadedImage && (
    <p>
        Selected Image: {uploadedImage.name}
    </p>
)}
<label>Add Custom Text:</label>

<textarea
    placeholder="Enter name or message to print on your product..."
    value={customization.customText || ""}
    onChange={(e) =>
        setCustomization({
            ...customization,
            customText: e.target.value
        })
    }
/>
<label>Choose Print Position:</label>

<select
    value={customization.position || ""}
    onChange={(e) =>
        setCustomization({
            ...customization,
            position: e.target.value
        })
    }
>
    <option value="">Select Position</option>
    <option value="Front">Front</option>
    <option value="Back">Back</option>
    <option value="Left Side">Left Side</option>
    <option value="Right Side">Right Side</option>
    <option value="Center">Center</option>
</select>
<div className="estimated-price">
    <h3>Estimated Price</h3>
    <h2>₹{estimatedPrice}</h2>
    <p>Final price may vary based on your customization requirements.</p>
</div>
<button onClick={handlePlaceOrder}>
    Place Order
</button>
<div className="product-preview">
    <h3>Product Preview</h3>

    {selectedProduct.images && selectedProduct.images.length > 0 && (
        <img
            src={`https://giftora-backend-i5p6.onrender.com${selectedProduct.images[0]}`}
            alt="Product Preview"
        />
    )}

    {customization.customText && (
        <p>{customization.customText}</p>
    )}
    <p><strong>Colour:</strong> {customization.color || "Not selected"}</p>
<p><strong>Size:</strong> {customization.size || "Not selected"}</p>
<p><strong>Material:</strong> {customization.material || "Not selected"}</p>
<p><strong>Design:</strong> {customization.design || "Not selected"}</p>
<p><strong>Print Position:</strong> {customization.position || "Not selected"}</p>
</div>
    </div>
)}

{activePage === "My Quotations" && (
    <div className="quotation-form">
        <h2>Request a Custom Quotation</h2>
        <p>Tell us what you want to create.</p>

        <label>Your Name</label>
        <input
            type="text"
            value={customerName}
            onChange={(e) => {
                setCustomerName(e.target.value);
                localStorage.setItem("customerName", e.target.value);
            }}
            placeholder="Enter your name"
        />

        <label>Product Name</label>
        <input
            type="text"
            placeholder="What product do you want?"
            value={quotationForm.productName}
            onChange={(e) =>
                setQuotationForm({
                    ...quotationForm,
                    productName: e.target.value
                })
            }
        />

        <label>Quantity</label>
        <input
            type="number"
            min="1"
            value={quotationForm.quantity}
            onChange={(e) =>
                setQuotationForm({
                    ...quotationForm,
                    quantity: e.target.value
                })
            }
        />

        <label>Customization Details</label>
        <textarea
            placeholder="Describe your design, material, size, colour, etc."
            value={quotationForm.customizationDetails}
            onChange={(e) =>
                setQuotationForm({
                    ...quotationForm,
                    customizationDetails: e.target.value
                })
            }
        />

        <label>Your Budget (₹)</label>
        <input
            type="number"
            min="0"
            placeholder="Enter your budget"
            value={quotationForm.customerBudget}
            onChange={(e) =>
                setQuotationForm({
                    ...quotationForm,
                    customerBudget: e.target.value
                })
            }
        />

        <button onClick={handleSubmitQuotation}>
            Submit Quotation Request
        </button>

<div className="my-quotations-list">
    <h2>My Submitted Requests</h2>

    {myQuotations.length === 0 ? (
        <p>No quotation requests yet.</p>
    ) : (
        myQuotations.map(item => (
            <div className="quotation-card" key={item._id}>
                <h3>{item.productName}</h3>

                <p><strong>Quantity:</strong> {item.quantity}</p>

                <p>
                    <strong>Customization:</strong>{" "}
                    {item.customizationDetails || "None"}
                </p>

                <p>
                    <strong>Your Budget:</strong> ₹{item.customerBudget}
                </p>

                <p>
                    <strong>Status:</strong> {item.status}
                </p>
                  {item.status === "Quoted" && (
    <div className="quotation-actions">
        <button onClick={() => handleQuotationDecision(item._id, "Accepted")}>
            Accept Quotation
        </button>

        <button onClick={() => handleQuotationDecision(item._id, "Rejected")}>
            Reject Quotation
        </button>
    </div>
)}
                {item.status !== "Pending" && (
                    <>
                        <p>
                            <strong>Producer's Quoted Price:</strong>{" "}
                            ₹{item.quotedPrice}
                        </p>

                        <p>
                            <strong>Manufacturing Time:</strong>{" "}
                            {item.manufacturingDays} days
                        </p>
                    </>
                )}
            </div>
        ))
    )}
</div>

    </div>



)}

              {activePage === "Producer Store" ||
 activePage === "Customize Product" ||
 activePage === "My Quotations" ? null : activePage === "Messages" ? (
    
<div className="customer-messages">

    {/* LEFT SECTION */}
    <div className="messages-sidebar">

        <div className="messages-section">
            <h2>Contact a Producer</h2>

            <div className="new-message-form">

                <p>Available producers: {producers.length}</p>

                <label>Select Producer</label>

                <select
                    value={selectedProducer?._id || ""}
                    onChange={(e) => {
                        const producer = producers.find(
                            p => p._id === e.target.value
                        );
                        setSelectedProducer(producer || null);
                    }}
                >
                    <option value="">Choose a producer</option>

                    {producers.map(producer => (
                        <option key={producer._id} value={producer._id}>
                            {producer.businessName}
                        </option>
                    ))}
                </select>

                <label>Subject</label>

                <input
                    type="text"
                    placeholder="Enter subject"
                    value={messageSubject}
                    onChange={e => setMessageSubject(e.target.value)}
                />

                <label>Your Message</label>

                <textarea
                    placeholder="Write your message..."
                    value={messageText}
                    onChange={e => setMessageText(e.target.value)}
                />

                <button onClick={handleStartConversation}>
                    Send Message
                </button>

            </div>
        </div>

        <div className="messages-section">
            <h2>My Conversations</h2>

            <div className="conversation-list">

                {conversations.length === 0 ? (
                    <p>No conversations yet.</p>
                ) : (
                    conversations.map(item => (
                        <div className="conversation-item" key={item._id}>
                            <h3>{item.producerName}</h3>
                            <p>{item.subject}</p>
                            <p>Status: {item.status}</p>

                            <button
                                onClick={() => setSelectedConversation(item)}
                            >
                                Open Conversation
                            </button>
                        </div>
                    ))
                )}

            </div>
        </div>

    </div>

    {/* RIGHT SECTION */}
    <div className="messages-chat-panel">

        {selectedConversation ? (
            <div className="customer-chat">

                <h3>Chat with {selectedConversation.producerName}</h3>

                <div className="chat-messages">
                    {selectedConversation.messages.map((message, index) => (
                        <div key={index}>
                            <strong>{message.sender}:</strong>
                            <p>{message.text}</p>
                        </div>
                    ))}
                </div>

                {selectedConversation.status === "Open" && (
                    <>
                        <textarea
                            placeholder="Write your reply..."
                            value={replyText}
                            onChange={e => setReplyText(e.target.value)}
                        />

                        <button onClick={handleSendReply}>
                            Send Reply
                        </button>
                    </>
                )}

            </div>
        ) : (
            <div className="empty-chat">
                <h3>Your Messages</h3>
                <p>Select a conversation to view your messages here.</p>
            </div>
        )}

    </div>

</div>

) : activePage === "My Orders" ? (
    <div className="my-orders">
        {myOrders.length === 0 ? (
            <p>You haven't placed any orders yet.</p>
        ) : (
            myOrders.map(order => (
                <div className="producer-card" key={order._id}>
                    <h2>{order.productName}</h2>
                    {order.customizationDetails?.uploadedImage && (
    <img
        src={`https://giftora-backend-i5p6.onrender.com${order.customizationDetails.uploadedImage}`}
        alt="Uploaded customization"
        width="150"
    />
)}
                    <p><strong>Customer:</strong> {order.customerName}</p>
                    <p><strong>Quantity:</strong> {order.quantity}</p>
                    <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>
                    <p><strong>Status:</strong> {order.status}</p>
                    {order.status === "Rejected" ? (
    <p className="order-rejected">This order has been rejected.</p>
) : (
    <div className="order-tracker">
        {orderStatuses.map((status, index) => {
            const currentIndex = orderStatuses.indexOf(order.status);

            return (
                <div
                    key={status}
                    className={
                        index <= currentIndex
                            ? "order-step completed"
                            : "order-step"
                    }
                >
                    <div className="order-step-circle">
                        {index <= currentIndex ? "✓" : index + 1}
                    </div>
                    <p>{status}</p>
                </div>
            );
        })}
    </div>
)}
                    {order.customizationDetails && (
    <div>
        <h3>Customization Details</h3>
        <p>Colour: {order.customizationDetails.color}</p>
        <p>Size: {order.customizationDetails.size}</p>
        <p>Material: {order.customizationDetails.material}</p>
        <p>Design: {order.customizationDetails.design}</p>
        <p>Custom Text: {order.customizationDetails.customText}</p>
        <p>Print Position: {order.customizationDetails.position}</p>
    </div>
)}
                    <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
            ))
        )}
    </div>
) : activePage === "Home" ? (
    <p>Welcome to Giftora! Discover unique gifts made just for you.</p>
) : activePage === "Explore Producers" ? (
    <div className="producer-list">

        {producers.length === 0 ? (
            <p>No producers available yet.</p>
        ) : (
            producers.map(producer => (
                <div className="producer-card" key={producer._id}>

                    {producer.logo && (
                        <img
                            src={`https://giftora-backend-i5p6.onrender.com${producer.logo}`}
                            alt={producer.businessName}
                        />
                    )}

                    <h2>{producer.businessName}</h2>

                    <p>{producer.description}</p>

                    <p><strong>Owner:</strong> {producer.ownerName}</p>

                    <p><strong>Address:</strong> {producer.address}</p>

                    <button onClick={() => fetchProducerProducts(producer)}>
    View Store
</button>

                </div>
            ))
        )}

    </div>
) : (
    <p>{activePage} section is coming soon.</p>
)}

            </main>

        </div>
    );
}

export default CustomerDashboard;


