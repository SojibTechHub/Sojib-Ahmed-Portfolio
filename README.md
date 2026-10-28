# Sojib Ahmed Portfolio

A world-class, premium MERN Stack Developer Portfolio website built with React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB.

## Features

- Modern, cinematic dark theme UI/UX
- AI-powered chatbot (Gemini API)
- Responsive design (Mobile, Tablet, Laptop, Desktop)
- Dark/Light mode toggle
- Admin dashboard
- Contact form with email notifications
- GitHub integration
- Project case studies
- Skills showcase with real icons
- Certificate section
- Smooth animations (Framer Motion, GSAP)

## Tech Stack

### Frontend
- React.js + TypeScript
- Tailwind CSS
- Framer Motion
- GSAP
- Vite

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Nodemailer

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

## Author

**Sojib Ahmed** - MERN Stack Developer
- GitHub: [@sojibahmedshorif25-ai](https://github.com/sojibahmedshorif25-ai)
- Email: sojibahmedshorif25@gmail.com

## License

---

## 🛠️ Tech Stack

### Client

| Technology | Purpose |
|------------|---------|
| **React 19** | UI library with latest features |
| **Vite** | Lightning-fast build tool |
| **TypeScript** | Type-safe development |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Declarative animations |
| **GSAP** | Professional-grade animations |
| **Three.js** | 3D graphics & effects |
| **Zustand** | Lightweight state management |
| **React Hook Form + Zod** | Form handling & validation |
| **Axios** | HTTP client |
| **Swiper** | Touch-enabled carousels |
| **Recharts** | Beautiful data visualizations |
| **Lenis** | Smooth scroll experience |

### Server

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MongoDB + Mongoose** | Database & ODM |
| **JWT** | Secure authentication |
| **Nodemailer** | Email service |
| **Google Gemini API** | AI chatbot intelligence |

---

## 📁 Project Structure

```
Sojib-Ahmed-Portfolio/
├── client/                          # 🎨 React + Vite Frontend
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Chatbot.tsx          # Gemini AI Chatbot
│   │   │   ├── Footer.tsx
│   │   │   └── ui/                  # shadcn-style primitives
│   │   ├── pages/                   # Route pages
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── store/                   # Zustand state
│   │   ├── lib/                     # Utilities
│   │   ├── types/                   # TypeScript types
│   │   ├── App.tsx                  # Root component
│   │   └── main.tsx                 # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── server/                          # ⚙️ Express.js Backend
│   ├── src/
│   │   ├── config/                  # DB & env configuration
│   │   ├── controllers/             # Route handlers
│   │   ├── middleware/               # Auth & error middleware
│   │   ├── models/                  # Mongoose schemas
│   │   ├── routes/                  # API routes
│   │   ├── services/                # Business logic
│   │   └── utils/                   # Helpers
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.0
- **MongoDB** (local or Atlas)
- **Google Gemini API Key**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/SojibTechHub/Sojib-Ahmed-Portfolio.git

# 2. Install Client Dependencies
cd client
npm install

# 3. Install Server Dependencies
cd ../server
npm install

# 4. Configure Environment Variables
cp .env.example .env
```

### Environment Variables

```env
# Server
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/portfolio
JWT_SECRET=your_super_secret_key
GEMINI_API_KEY=your_gemini_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Client
VITE_API_URL=http://localhost:5000
```

### Run Development

```bash
# Terminal 1 — Client
cd client
npm run dev

# Terminal 2 — Server
cd server
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/projects` | Get all projects |
| POST | `/api/projects` | Create project (admin) |
| POST | `/api/contact` | Send contact email |
| POST | `/api/chat` | Chat with AI bot |

---

## 🌐 Deployment

| Service | Platform | URL |
|---------|----------|-----|
| Frontend | **Vercel** | [sojib-ahmed-portfolio.vercel.app](https://sojib-ahmed-portfolio.vercel.app) |
| Backend | **Render** | [sojib-ahmed-portfolio-server.onrender.com](https://sojib-ahmed-portfolio-server.onrender.com) |
| Database | **MongoDB Atlas** | Cloud |

---

## 👨‍💻 Author

**Sojib Ahmed**

[![GitHub](https://img.shields.io/badge/GitHub-SojibTechHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SojibTechHub)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sojib_Ahmed-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sojib-ahmed-shorif)
[![Portfolio](https://img.shields.io/badge/Portfolio-Live-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-inky-two-40.vercel.app)

---

<div align="center">

**⭐ If you found this project helpful, give it a star!**

</div>
