# 🏥 SecureRx - Tamper-Proof E-Prescription Platform

> A blockchain-verified healthcare prescription system connecting Doctors, Patients, and Pharmacists.

[![Live Demo](https://img.shields.io/badge/demo-live-success?style=for-the-badge)](http://localhost:5173)
[![Hackathon](https://img.shields.io/badge/built%20for-hackathons-orange?style=for-the-badge)](#)

---

## 🚀 Quick Start

###Try Demo Mode (Fastest!)
1. Open [http://localhost:5173](http://localhost:5173)
2. Click **"🎭 Try Demo"**
3. Choose a role (Doctor/Patient/Pharmacist)
4. Explore the platform instantly!

### Run Locally
```bash
# Backend
cd backend && npm install && npm start

# Frontend
cd web/vite-project && npm install && npm run dev
```

---

## ✨ Features

### 🩺 For Doctors
- **Issue Digital Prescriptions** - Create tamper-proof prescriptions instantly
- **Patient Management** - Track prescription history by patient ID
- **Blockchain Verification** - Every prescription is cryptographically hashed

### 👤 For Patients
- **Medical History** - View all your prescriptions in one place
- **Download PDF** - Export prescriptions as professional PDFs
- **Real-time Status** - See which prescriptions have been dispensed

### 💊 For Pharmacists
- **Verify Authenticity** - Confirm prescriptions via blockchain hash
- **Patient Lookup** - Search prescriptions by patient email/ID
- **Dispense Tracking** - Mark medications as dispensed

---

## 🏗️ Tech Stack

### Frontend
- **React** + **Vite** - Modern, fast UI
- **Premium Design System** - Hospital-themed UI with glassmorphism
- **jsPDF** - PDF export functionality
- **React Hot Toast** - Beautiful notifications

### Backend
- **Node.js** + **Express** - RESTful API
- **MongoDB** - Prescription & user data
- **JWT** - Secure authentication
- **Bcrypt** - Password hashing
- **Crypto** - Blockchain-style hashing

### Enterprise Auth Service (NEW)
- **NestJS** + **TypeScript** - Production-grade microservice
- **TypeORM** + **SQLite** - Dev database
- **Passport** + **JWT** - Authentication strategy

---

## 📸 Screenshots

### Landing Page
- Modern hero section with feature cards
- One-click demo mode for hackathon judges

### Doctor Dashboard
- Clean prescription creation form
- Instant success notifications

### Patient Dashboard
- Medication history table
- PDF download for each prescription

### Pharmacist Dashboard
- Patient search functionality
- One-click dispensing

---

## 🎯 Use Cases

### Perfect For:
- **Hackathons** - Impressive demo-ready project
- **Portfolio** - Shows full-stack + blockchain skills
- **Proof of Concept** - Validate healthcare tech ideas
- **Interviews** - Discuss architecture & design decisions

---

## 🔐 Security Features

- ✅ **Password Hashing** (Bcrypt)
- ✅ **JWT Tokens** (15-minute expiry)
- ✅ **Blockchain-Style Hashing** (SHA-256)
- ✅ **Role-Based Access Control** (RBAC)
- ✅ **Tamper Detection** (Hash verification)

---

## 📦 Project Structure

```
hackathon-project/
├── backend/                 # Legacy Node.js API
│   ├── index.js            # Express server + MongoDB
│   └── package.json
├── web/vite-project/       # React frontend
│   ├── src/
│   │   ├── App.jsx         # Main application
│   │   ├── utils/
│   │   │   ├── demoData.js # Demo user credentials
│   │   │   └── pdfExport.js# PDF generation
│   └── package.json
└── secure-rx-enterprise/   # New microservices (in progress)
    └── services/
        └── auth/           # NestJS Auth Service
```

---

## 🎭 Demo Credentials

Use these pre-configured accounts in Demo Mode:

| Role | Email | Password |
|:-----|:------|:---------|
| Doctor | `dr.sharma@securerx.demo` | `Demo@123` |
| Patient | `patient@securerx.demo` | `Demo@123` |
| Pharmacist | `pharmacy@securerx.demo` | `Demo@123` |

---

## 🚢 Deployment Status

- **Frontend**: Ready for Vercel ✅
- **Backend**: Ready for Render/Railway ✅
- **Database**: Ready for MongoDB Atlas ✅
- **Production URL**: *Coming Soon*

---

## 🛠️ Future Enhancements

### Phase 2 (Next Steps)
- [ ] QR Code generation for prescriptions
- [ ] Multi-Factor Authentication (MFA)
- [ ] Analytics dashboard with charts
- [ ] Real-time notifications
- [ ] Mobile app (React Native)

### Phase 3 (Enterprise)
- [ ] Hyperledger Fabric integration
- [ ] HIPAA compliance certification
- [ ] Hospital admin management
- [ ] Drug interaction warnings
- [ ] Pharmacy inventory tracking

---

## 📝 License

MIT License - Built for educational & hackathon purposes

---

## 👨‍💻 Developer

**Built by**: [Your Name]  
**Contact**: [Your Email]  
**Portfolio**: [Your Portfolio URL]

---

## 🏆 Achievements

- ✅ Full-stack MERN application
- ✅ Authentication & Authorization
- ✅ Blockchain-inspired security
- ✅ Microservices architecture (partial)
- ✅ Premium UI/UX design
- ✅ Demo mode for presentations

---

**⭐ If this project helped you, give it a star!**
