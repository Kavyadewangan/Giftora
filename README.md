# Giftora 🎁
### Connecting Local Producers with Personalized Gifting

## About the Project
Giftora is a web-based platform that connects customers with local manufacturers, artisans and small businesses. It makes personalized gifting easier by allowing customers to explore products, request customizations and communicate directly with producers.

The platform also helps local producers showcase their products and manage customer orders digitally.

## Problem Statement
Small local producers often struggle to reach customers and showcase their customized products online. At the same time, customers may find it difficult to discover local producers who can fulfill personalized gifting requirements.

Giftora aims to bridge this gap through a single digital platform.

## Key Features

### Customer Features
- Explore available producers and their products.
- Customize products with colour, size, material and design preferences.
- Upload reference images for customization.
- Place and track orders.
- Request quotations for customized products.
- Communicate directly with producers.

### Producer Features
- Manage business profiles.
- Add and showcase products.
- Maintain a design gallery.
- Manage incoming orders and update order statuses.
- Respond to customer quotation requests.
- Communicate with customers.

## Technology Stack
- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Deployment:** Vercel (Frontend), Render (Backend)
- **Version Control:** Git and GitHub

## Future Scope
- Secure online payment integration.
- AI-powered gift recommendations.
- AI-based design previews.
- Location-based producer discovery.
- Delivery tracking.
- More advanced business management tools.

*These features are planned for future development.*

## Running the Project Locally

### 1. Clone the repository
```bash
git clone https://github.com/Kavyadewangan/Giftora.git
cd Giftora
```

### 2. Set up the backend
```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

### 3. Set up the frontend
Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL shown in your terminal.

## Live Demo
https://giftora-public-ri88.vercel.app/

## Project Repository
https://github.com/Kavyadewangan/Giftora

---
**Giftora – Making personalized gifting easier while empowering local businesses.**
