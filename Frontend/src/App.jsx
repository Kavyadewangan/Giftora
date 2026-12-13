
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import ProducerDashboard from "./pages/ProducerDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import DeliveryDashboard from "./pages/DeliveryDashboard";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route path="/producer-dashboard" element={<ProducerDashboard />} />

                <Route path="/customer-dashboard" element={<CustomerDashboard />} />

                <Route path="/delivery-dashboard" element={<DeliveryDashboard />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
