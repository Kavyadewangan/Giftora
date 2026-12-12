import BusinessProfile from "./BusinessProfile";
import { useState } from "react";
import "./ProducerDashboard.css";
import ProductManagement from "./ProductManagement";
import MaterialsStock from "./MaterialsStock";
import DesignGallery from "./DesignGallery";
import ServiceAreas from "./ServiceAreas";
import OrderManagement from "./OrderManagement";
import QuotationManagement from "./QuotationManagement";
import Messages from "./Messages";
import ProductionUpdates from "./ProductionUpdates";
import WorkshopVisits from "./WorkshopVisits";
import Reviews from "./Reviews";
function ProducerDashboard() {
    const [activePage, setActivePage] = useState("Overview");

    const menuItems = [
        "Overview",
        "Business Profile",
        "Products",
        "Design Gallery",
        "Materials & Stock",
        "Service Areas",
        "Orders",
        "Quotations",
        "Messages",
        "Production Updates",
        "Workshop Visits",
        "Reviews"
    ];

    return (
        <div className="producer-layout">

            {/* SIDEBAR */}
            <aside className="producer-sidebar">

                <h2 className="dashboard-logo">Giftora</h2>
                <p className="sidebar-subtitle">Producer Panel</p>

                <nav>
                    {menuItems.map((item) => (
                        <button
                            key={item}
                            className={activePage === item ? "menu-item active" : "menu-item"}
                            onClick={() => setActivePage(item)}
                        >
                            {item}
                        </button>
                    ))}
                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <main className="producer-main">

                <header className="producer-header">
                    <div>
                        <h1>{activePage}</h1>
                        <p>Manage your gifting business with Giftora.</p>
                    </div>

                    <div className="producer-profile">
                        <span>🏪</span>
                        <span>Producer</span>
                    </div>
                </header>

                {activePage === "Overview" && (
                    <section className="overview-section">

                        <h2>Welcome, Producer!</h2>
                        <p>Here's what's happening with your business.</p>

                        <div className="overview-cards">

                            <div className="overview-card">
                                <h3>Total Products</h3>
                                <h2>0</h2>
                            </div>

                            <div className="overview-card">
                                <h3>New Orders</h3>
                                <h2>0</h2>
                            </div>

                            <div className="overview-card">
                                <h3>Pending Quotations</h3>
                                <h2>0</h2>
                            </div>

                            <div className="overview-card">
                                <h3>Customer Reviews</h3>
                                <h2>0</h2>
                            </div>

                        </div>

                    </section>
                )}

                {activePage === "Business Profile" && (
    <BusinessProfile />
)}

{activePage === "Products" && (
    <ProductManagement />
)}
{activePage === "Materials & Stock" && (
    <MaterialsStock />
)}
{activePage === "Design Gallery" && (
    <DesignGallery />
)}
{activePage === "Service Areas" && (
    <ServiceAreas />
)}
{activePage === "Orders" && (
    <OrderManagement />
)}      
{activePage === "Explore Products" && <ExploreProducts />}
{activePage === "Quotations" && <QuotationManagement />}
{activePage === "Messages" && <Messages />}
{activePage === "Production Updates" && <ProductionUpdates />}
{activePage === "Workshop Visits" && <WorkshopVisits />}   
{activePage === "Reviews" && <Reviews />} 
{activePage !== "Overview" &&
 activePage !== "Business Profile" &&
 activePage !== "Products" &&
 activePage !== "Materials & Stock" &&
 activePage !== "Design Gallery" &&
 activePage !== "Service Areas" &&
 activePage != "Explore Products" && 
 activePage !== "Messages" &&
 activePage !== "Production Updates" &&
 activePage !== "Workshop Visits" &&
 activePage !== "Reviews" && (
    <section className="overview-section">
        <h2>{activePage}</h2>
        <p>We'll build this section next!</p>
    </section>
)}

            </main>

        </div>
    );
}

export default ProducerDashboard;
