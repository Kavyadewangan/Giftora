
import { useState } from "react";
import "./Login.css";


function Login() {
    const [role, setRole] = useState("customer");

    const handleLogin = (e) => {
        e.preventDefault();

        if (role === "producer") {
            window.location.href = "/producer-dashboard";
        }
        else if (role === "customer") {
            window.location.href = "/customer-dashboard";
        }
        else if (role === "delivery") {
            window.location.href = "/delivery-dashboard";
        }
    };

    return (
        <div className="login-container">

            <div className="login-left">
                <h1>Giftora</h1>
                <p className="tagline">
                    Every gift tells a story.
                    Make yours personal.
                </p>
            </div>

            <div className="login-right">

                <form onSubmit={handleLogin}>
                    <h2>Welcome!</h2>
                    <p>Select your role to continue.</p>

                    <div className="role-selection">
                        <label>Continue as</label>

                        <div className="role-cards">

                            <div
                                className={`role-card ${role === "customer" ? "active" : ""}`}
                                onClick={() => setRole("customer")}
                            >
                                <span>🛍️</span>
                                <p>Consumer</p>
                            </div>

                            <div
                                className={`role-card ${role === "producer" ? "active" : ""}`}
                                onClick={() => setRole("producer")}
                            >
                                <span>🏪</span>
                                <p>Producer</p>
                            </div>

                            <div
                                className={`role-card ${role === "delivery" ? "active" : ""}`}
                                onClick={() => setRole("delivery")}
                            >
                                <span>🚚</span>
                                <p>Delivery Partner</p>
                            </div>

                        </div>
                    </div>

                    <button type="submit" className="login-btn">
                        Continue
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Login;
