# ROMS — Robotic Operations Management System

A web-based management and monitoring platform for autonomous solar panel 
cleaning robots at GUtech Solar Farm, Oman.

## Tech Stack
- Frontend: React.js
- Backend: Node.js + Express.js
- Database: SQLite

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm

### Steps

1. Clone the repository
   git clone https://github.com/Efaa-AuladThani/ROMS.git
   cd ROMS

2. Install frontend dependencies
   cd frontend
   npm install

3. Install backend dependencies
   cd ../backend
   npm install

4. Start the backend server
   node server.js

5. Open a new terminal and start the frontend
   cd frontend
   npm start

6. Open your browser and go to:
   http://localhost:3000

## Demo Accounts

| Username   | Password     | Role          | Access              |
|------------|--------------|---------------|---------------------|
| admin      | admin123     | Administrator | Full access         |
| operator   | operator123  | Operator      | Robot control       |
| researcher | research123  | Researcher    | Data & export       |
| guest      | guest123     | Guest         | View only           |
