
import { useState, useEffect } from "react";
import "./Reviews.css";

function Reviews() {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch("https://giftora-backend-i5p6.onrender.com/api/reviews")
            .then(res => res.json())
            .then(data => setReviews(data))
            .catch(err => console.log(err));
    }, []);
    
const handleReply = async (id) => {
    try {
        const response = await fetch(
            `https://giftora-backend-i5p6.onrender.com/api/reviews/${id}/reply`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    producerReply: replyTexts[id]
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to submit reply");
        }

        const updatedReview = await response.json();

        setReviews(prev =>
            prev.map(review =>
                review._id === id ? updatedReview : review
            )
        );

        setReplyTexts(prev => ({
            ...prev,
            [id]: ""
        }));

    } catch (error) {
        console.log(error);
        alert("Could not submit reply.");
    }
};

    const averageRating = reviews.length > 0
        ? (
            reviews.reduce((sum, review) => sum + review.rating, 0) /
            reviews.length
        ).toFixed(1)
        : "0.0";

    return (
        <div className="reviews-page">
            <h2>Customer Reviews</h2>
            <p>See what customers think about your products and services.</p>

            <div className="reviews-summary">
                <h3>{averageRating} / 5 ⭐</h3>
                <p>Average Rating</p>
                <p>{reviews.length} Customer Reviews</p>
            </div>

            {reviews.length === 0 ? (
                <div className="empty-reviews">
                    <h3>No reviews yet</h3>
                    <p>Customer reviews will appear here.</p>
                </div>
            ) : (
                <div className="reviews-list">
                    {reviews.map(review => (
                        <div className="review-card" key={review._id}>
                            <h3>{review.customerName}</h3>

                            <p className="review-stars">
                                {"⭐".repeat(review.rating)}
                            </p>

                            <p><strong>Product:</strong> {review.productName}</p>
                            <p>{review.comment}</p>

{review.producerReply && (
    <div className="producer-reply">
        <strong>Your Reply:</strong>
        <p>{review.producerReply}</p>
    </div>
)}

<textarea
    placeholder="Write your reply to this review..."
    value={replyTexts[review._id] || ""}
    onChange={(e) =>
        setReplyTexts(prev => ({
            ...prev,
            [review._id]: e.target.value
        }))
    }
/>

<button
    onClick={() => handleReply(review._id)}
    disabled={!replyTexts[review._id]?.trim()}
>
    {review.producerReply ? "Update Reply" : "Send Reply"}
</button>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Reviews;
