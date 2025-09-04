# Setup Guide - Expense Tracker MERN Application

This guide will walk you through setting up and running your expense tracker application step by step.

## Prerequisites

Before you begin, make sure you have the following installed:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Either local installation or MongoDB Atlas account
- **Git** (optional, for version control)

## Step 1: Install Dependencies

Open your terminal/command prompt in the project root directory and run:

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install

# Return to root directory
cd ..
```

## Step 2: Database Setup

### Option A: Local MongoDB
1. Install MongoDB locally on your machine
2. Start MongoDB service
3. Create a `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb://localhost:27017/expense-tracker
PORT=5000
NODE_ENV=development
```

### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Create a `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker
PORT=5000
NODE_ENV=development
```

**Important**: Replace `username`, `password`, and `cluster.mongodb.net` with your actual MongoDB Atlas credentials.

## Step 3: Start the Application

### Development Mode (Recommended)
This will start both frontend and backend simultaneously:

```bash
npm run dev
```

### Individual Services
If you prefer to run services separately:

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## Step 4: Access Your Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Test**: http://localhost:5000/api/expenses

## Step 5: Test the Application

1. Open your browser and go to http://localhost:3000
2. Try adding a new expense using the form
3. Test editing an existing expense
4. Test deleting an expense
5. Verify that the total expenses update correctly

## Troubleshooting

### Common Issues

**Port already in use:**
- Change the port in the `.env` file
- Kill processes using the ports: `npx kill-port 3000 5000`

**MongoDB connection failed:**
- Check if MongoDB is running
- Verify your connection string
- Ensure network access (for Atlas)

**Frontend not loading:**
- Check if the backend is running
- Verify the proxy setting in `client/package.json`
- Check browser console for errors

**Dependencies not found:**
- Delete `node_modules` folders and `package-lock.json` files
- Run `npm install` again

### Error Messages

**"Module not found" errors:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

**"Cannot connect to MongoDB":**
- Verify MongoDB is running
- Check your `.env` file
- Test connection string manually

## Project Structure Explanation

```
expensetracker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
├── server/                 # Node.js backend
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── config/            # Configuration files
│   ├── index.js           # Server entry point
│   └── package.json       # Backend dependencies
├── package.json            # Root scripts
└── README.md              # Project documentation
```

## Learning Points

As you work with this application, pay attention to:

1. **State Management**: How React hooks manage component state
2. **API Integration**: How frontend communicates with backend
3. **Database Operations**: CRUD operations with MongoDB
4. **Form Handling**: Controlled components and form validation
5. **Responsive Design**: CSS Grid and Flexbox for layouts
6. **Error Handling**: User-friendly error messages and validation

## Next Steps

Once you're comfortable with the current implementation, consider adding:

- User authentication and accounts
- Expense categories management
- Data visualization (charts/graphs)
- Export functionality (CSV, PDF)
- Budget tracking and alerts
- Mobile app using React Native

## Getting Help

If you encounter issues:
1. Check the browser console for errors
2. Check the terminal for backend errors
3. Verify all dependencies are installed
4. Ensure MongoDB is running and accessible
5. Check your `.env` file configuration

Happy coding! 🚀
