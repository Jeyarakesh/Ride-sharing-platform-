# Saarthi (RIDE)

Community-powered group rides for India. Share autos & buses on fixed corridors.

## Tech Stack
- **Frontend**: React.js + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB

## Features
- **Group Bookings**: Real-time coordination for shared corridors.
- **Verified Community**: Dedicated verification flows for students, professionals, and saarthis (drivers).
- **Dynamic Dashboards**: Waitlist management, live tracking (prototype), and transparent fuel indexing.
- **Micro-entrepreneurship**: Direct earnings for drivers with no hidden commissions.

## Local Development Setup

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed on your machine.

### 2. Environment Variables
Copy the `.env.example` files in both the root directory and the `server` directory to `.env` and fill in the values.

```bash
# In the root directory
cp .env.example .env

# In the server directory
cd server
cp .env.example .env
cd ..
```

### 3. Installation
Install dependencies for both the frontend and backend.
```bash
npm install
cd server
npm install
cd ..
```

### 4. Running the App
You can start both the React frontend and the Express backend concurrently using a single command:
```bash
npm run dev:all
```
- The frontend will run on `http://localhost:5173`
- The backend API will run on `http://localhost:5000`

## Contributing
Please ensure your code is formatted and linted (`npm run lint`) before creating a pull request.
