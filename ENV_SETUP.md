# MANUAL .env FILE CREATION

Since the .env file cannot be created automatically, follow these steps:

## Step 1: Navigate to Server Directory
```bash
cd server
```

## Step 2: Create .env File
1. Right-click in the server folder
2. Select "New" → "Text Document"
3. Name it exactly `.env` (with the dot, no extension)
4. If Windows asks about the extension, click "Yes"

## Step 3: Add Content
Open the .env file and add this exact content:

```env
MONGODB_URI=mongodb+srv://noelantoshaji:admin@noel1234.bt4ury0.mongodb.net/expense-tracker?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

## Step 4: Save and Close
1. Save the file (Ctrl+S)
2. Close the text editor

## Step 5: Verify
The file should appear as `.env` (not `.env.txt`) in the server directory.

## Alternative: Use Command Line
If you prefer command line, run this from the server directory:
```bash
echo MONGODB_URI=mongodb+srv://noelantoshaji:admin@noel1234.bt4ury0.mongodb.net/expense-tracker?retryWrites=true^&w=majority > .env
echo PORT=5000 >> .env
echo NODE_ENV=development >> .env
```

## After Creating .env File
Go back to root directory and run:
```bash
cd ..
npm run dev
```
