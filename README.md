# Student Team Members Management Application 🚀

A premium full-stack application built with the MERN stack to manage student team members, their roles, and profiles.

## ✨ Features
- **Dynamic Landing Page:** Engaging entry point with team introduction.
- **Add Team Members:** Modern form with real-time image preview and validation.
- **Members Directory:** Beautiful card-based layout to view all team members.
- **Individual Profiles:** Detailed view for each member using unique IDs.
- **Image Upload:** Professional photo handling stored on the server.
- **Responsive Design:** Premium UI that works seamlessly across all devices.

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, TypeScript, React Router, Axios.
- **Backend:** Node.js, Express.
- **Database:** MongoDB (via Mongoose).
- **Styling:** Vanilla CSS (Modern Design System).
- **File Upload:** Multer.

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB running locally (default: `mongodb://127.0.0.1:27017/teamDB`)

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   *The server will run on http://localhost:5000*

### Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The app will run on http://localhost:5173*

## 🔗 API Endpoints
- `GET /api/members` - Retrieve all team members.
- `POST /api/members` - Add a new team member (multipart/form-data).
- `GET /api/members/:id` - Fetch details of a single member.

## 📁 Project Structure
```text
fsd_test/
├── backend/
│   ├── models/        # Mongoose schema
│   ├── routes/        # API route handlers
│   ├── uploads/       # Member profile photos
│   └── server.js      # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Application screens
│   │   ├── services/   # API configuration
│   │   └── types/      # TypeScript interfaces
│   └── ...
└── ...
```
