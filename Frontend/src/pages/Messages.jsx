
import { useState, useEffect } from "react";
import "./Messages.css";

function Messages() {

    const [conversations, setConversations] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    // Fetch conversations
    useEffect(() => {
        fetchConversations();
    }, []);

    const fetchConversations = async () => {
        try {
            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/messages"
            );

            const data = await response.json();

            if (response.ok) {
                setConversations(data);
            }

        } catch (error) {
            console.error("Error fetching conversations:", error);
        }
    };

    // Send reply
    const sendReply = async (e) => {
        e.preventDefault();

        if (!reply.trim() || !selectedConversation) return;

        try {
            setLoading(true);

            const response = await fetch(
                `https://giftora-backend-i5p6.onrender.com/api/messages/${selectedConversation._id}/reply`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        sender: "Producer",
                        text: reply
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setConversations(previous =>
                    previous.map(item =>
                        item._id === data.conversation._id
                            ? data.conversation
                            : item
                    )
                );

                setSelectedConversation(data.conversation);
                setReply("");
            } else {
                alert(data.message || "Unable to send reply");
            }

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    // Close or reopen conversation
    const updateStatus = async (status) => {
        if (!selectedConversation) return;

        try {
            const response = await fetch(
                `https://giftora-backend-i5p6.onrender.com/api/messages/${selectedConversation._id}/status`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setConversations(previous =>
                    previous.map(item =>
                        item._id === data.conversation._id
                            ? data.conversation
                            : item
                    )
                );

                setSelectedConversation(data.conversation);
            }

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="messages-page">

            <h2>Messages</h2>

            <p className="messages-subtitle">
                Communicate with customers and manage their queries.
            </p>

            <div className="messages-container">

                {/* CONVERSATION LIST */}

                <div className="conversation-list">

                    <h3>Conversations</h3>

                    {conversations.map(item => (

                        <div
                            className={`conversation-item ${
                                selectedConversation?._id === item._id
                                    ? "active"
                                    : ""
                            }`}
                            key={item._id}
                            onClick={() => setSelectedConversation(item)}
                        >

                            <h4>{item.customerName}</h4>

                            <p>{item.subject}</p>

                            <span>{item.status}</span>

                        </div>

                    ))}

                    {conversations.length === 0 && (
                        <p className="no-conversations">
                            No conversations yet.
                        </p>
                    )}

                </div>

                {/* CHAT AREA */}

                <div className="chat-area">

                    {selectedConversation ? (

                        <>

                            <div className="chat-header">

                                <div>
                                    <h3>{selectedConversation.customerName}</h3>
                                    <p>{selectedConversation.subject}</p>
                                </div>

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            selectedConversation.status === "Open"
                                                ? "Closed"
                                                : "Open"
                                        )
                                    }
                                >
                                    {selectedConversation.status === "Open"
                                        ? "Close Conversation"
                                        : "Reopen Conversation"}
                                </button>

                            </div>

                            <div className="chat-messages">

                                {selectedConversation.messages.map((message, index) => (

                                    <div
                                        key={index}
                                        className={`chat-bubble ${
                                            message.sender === "Producer"
                                                ? "producer-message"
                                                : "customer-message"
                                        }`}
                                    >

                                        <strong>{message.sender}</strong>

                                        <p>{message.text}</p>

                                        <small>
                                            {new Date(message.sentAt).toLocaleString()}
                                        </small>

                                    </div>

                                ))}

                            </div>

                            {selectedConversation.status === "Open" && (

                                <form
                                    className="reply-form"
                                    onSubmit={sendReply}
                                >

                                    <input
                                        type="text"
                                        placeholder="Write your reply..."
                                        value={reply}
                                        onChange={e => setReply(e.target.value)}
                                    />

                                    <button
                                        type="submit"
                                        disabled={loading || !reply.trim()}
                                    >
                                        Send
                                    </button>

                                </form>

                            )}

                        </>

                    ) : (

                        <div className="select-conversation">
                            <h3>Select a conversation</h3>
                            <p>Choose a customer conversation to view messages.</p>
                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Messages;
