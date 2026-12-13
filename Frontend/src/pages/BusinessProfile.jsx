
import { useState, useEffect } from "react";
import "./BusinessProfile.css";

function BusinessProfile() {

    const [isEditing, setIsEditing] = useState(true);
    const [saved, setSaved] = useState(false);
    const [image, setImage] = useState(null);
    const [logoFile, setLogoFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const [profile, setProfile] = useState({
        businessName: "",
        ownerName: "",
        email: "",
        phone: "",
        description: "",
        address: ""
    });

    // LOAD PROFILE FROM DATABASE
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch(
                    "https://giftora-backend-i5p6.onrender.com/api/business"
                );

                if (response.status === 404) {
                    return;
                }

                if (!response.ok) {
                    throw new Error("Failed to fetch profile");
                }

                const data = await response.json();

                setProfile({
                    businessName: data.businessName || "",
                    ownerName: data.ownerName || "",
                    email: data.email || "",
                    phone: data.phone || "",
                    description: data.description || "",
                    address: data.address || ""
                });

                if (data.logo) {
                    setImage(`https://giftora-backend-i5p6.onrender.com${data.logo}`);
                }

                setSaved(true);
                setIsEditing(false);

            } catch (error) {
                console.error("Error loading profile:", error);
            }
        };

        fetchProfile();
    }, []);

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile({
            ...profile,
            [name]: value
        });

        setSaved(false);
    };

    // HANDLE LOGO UPLOAD
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setLogoFile(file);
            setImage(URL.createObjectURL(file));
            setSaved(false);
        }
    };

    // SAVE PROFILE TO DATABASE
    const handleSave = async () => {

        setLoading(true);

        try {
            const formData = new FormData();

            formData.append("businessName", profile.businessName);
            formData.append("ownerName", profile.ownerName);
            formData.append("email", profile.email);
            formData.append("phone", profile.phone);
            formData.append("description", profile.description);
            formData.append("address", profile.address);

            if (logoFile) {
                formData.append("logo", logoFile);
            }

            const response = await fetch(
                "https://giftora-backend-i5p6.onrender.com/api/business",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save profile");
            }

            setProfile({
                businessName: data.profile.businessName,
                ownerName: data.profile.ownerName,
                email: data.profile.email,
                phone: data.profile.phone,
                description: data.profile.description,
                address: data.profile.address
            });

            if (data.profile.logo) {
                setImage(`https://giftora-backend-i5p6.onrender.com${data.profile.logo}`);
            }

            setLogoFile(null);
            setSaved(true);
            setIsEditing(false);

            alert("Business profile saved successfully!");

        } catch (error) {
            console.error("Error saving profile:", error);
            alert(error.message || "Could not save profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="business-profile">

            <div className="profile-heading">
                <div>
                    <h2>Business Profile</h2>
                    <p>Tell customers about your business.</p>
                </div>

                {saved && (
                    <span className="saved-message">
                        Profile saved!
                    </span>
                )}
            </div>

            <form onSubmit={(e) => {
                e.preventDefault();
                handleSave();
            }}>

                <div className="business-image-section">

                    <div className="business-image">
                        {image ? (
                            <img src={image} alt="Business Logo" />
                        ) : (
                            <span>🏪</span>
                        )}
                    </div>

                    {isEditing && (
                        <div>
                            <label className="upload-label">
                                Upload Business Logo

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </label>

                            <p>Choose an image for your business.</p>
                        </div>
                    )}

                </div>

                <div className="profile-form-grid">

                    <div className="profile-field">
                        <label>Business Name</label>
                        <input
                            name="businessName"
                            value={profile.businessName}
                            onChange={handleChange}
                            placeholder="Enter business name"
                            disabled={!isEditing}
                            required
                        />
                    </div>

                    <div className="profile-field">
                        <label>Owner Name</label>
                        <input
                            name="ownerName"
                            value={profile.ownerName}
                            onChange={handleChange}
                            placeholder="Enter owner name"
                            disabled={!isEditing}
                            required
                        />
                    </div>

                    <div className="profile-field">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            disabled={!isEditing}
                            required
                        />
                    </div>

                    <div className="profile-field">
                        <label>Contact Number</label>
                        <input
                            type="tel"
                            name="phone"
                            value={profile.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            disabled={!isEditing}
                            required
                        />
                    </div>

                    <div className="profile-field full-width">
                        <label>Business Description</label>
                        <textarea
                            name="description"
                            value={profile.description}
                            onChange={handleChange}
                            placeholder="Describe your business and the products you create..."
                            disabled={!isEditing}
                            rows="4"
                        />
                    </div>

                    <div className="profile-field full-width">
                        <label>Business Address</label>
                        <textarea
                            name="address"
                            value={profile.address}
                            onChange={handleChange}
                            placeholder="Enter your complete business address"
                            disabled={!isEditing}
                            rows="3"
                            required
                        />
                    </div>

                </div>

                <div className="profile-actions">

                    {isEditing ? (
                        <button
                            type="submit"
                            className="save-profile-btn"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Profile"}
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="save-profile-btn"
                            onClick={() => {
                                setIsEditing(true);
                                setSaved(false);
                            }}
                        >
                            Edit Profile
                        </button>
                    )}

                </div>

            </form>

        </div>
    );
}

export default BusinessProfile;
