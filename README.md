# Expense Tracker - MERN Stack Application

A full-stack web application for tracking personal expenses built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- **Create**: Add new expense records with description, amount, category, and date
- **Read**: View all expenses in a clean, organized list
- **Update**: Edit existing expense details
- **Delete**: Remove expenses from the tracker
- **Responsive Design**: Works on both desktop and mobile devices

## Technology Stack

- **Frontend**: React.js with modern hooks and functional components
- **Backend**: Node.js with Express.js REST API
- **Database**: MongoDB with Mongoose ODM
- **Styling**: CSS with responsive design principles

## Project Structure

```
expensetracker/
├── client/          # React frontend application
├── server/          # Node.js/Express backend API
├── package.json     # Root package.json with scripts
└── README.md        # This file
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm run install-all
   ```

### Configuration

1. Create a `.env` file in the server directory:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   ```

2. For local MongoDB, use: `mongodb://localhost:27017/expense-tracker`

### Running the Application

#### Development Mode (Frontend + Backend)
```bash
npm run dev
```

#### Backend Only
```bash
npm run server
```

#### Frontend Only
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create a new expense
- `PUT /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense

## Learning Objectives

This project demonstrates:
- Full-stack JavaScript development
- RESTful API design
- Database operations with MongoDB
- State management in React
- Responsive UI/UX design
- CRUD operations implementation

## Next Steps

After completing this project, consider adding:
- User authentication
- Expense categories management
- Data visualization (charts/graphs)
- Export functionality
- Budget tracking features
