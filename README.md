
ExpenseFlow 💰

Full-Stack Personal Expense Management Application

ExpenseFlow is a full-stack web application designed to help users manage and track their personal expenses efficiently. It provides a user-friendly dashboard with expense tracking, analytics, budget monitoring, reports, and account management features.

Users can securely log in, manage their expenses, analyse spending patterns, and keep track of their financial activities.

🚀 Live Demo

- Frontend: https://expense-tracker-phi-five-33.vercel.app
- Backend: https://expense-tracker-divyanshu.onrender.com
- GitHub Repository: https://github.com/divyanshukumar292005/Expense-tracker

✨ Features

🔐 Authentication

- User login and signup interface
- JWT-based authentication
- Protected application access
- Session management
- Logout functionality

📊 Dashboard

- Overview of total expenses
- Expense summary cards
- Expense charts and visualisation
- Recent expense information

💳 Expense Management

- Add new expenses
- Edit existing expenses
- Delete expenses
- Search expenses
- Filter expenses by category and month
- Automatic date selection
- Persistent expense storage

📈 Analytics

- Category-wise expense analysis
- Monthly expense summaries
- Highest spending category
- Average monthly spending

💰 Budget Management

- Set a monthly budget
- Track monthly spending
- View remaining budget
- Monitor budget usage

📄 Reports

- View expense summaries
- Export expense data to CSV
- Download expense reports as PDF

👤 Profile

- View user profile information
- Access account details
- Logout functionality

⚙️ Settings

- Currency preferences
- Date format preferences
- Save application settings

❓ Help & Support

- Frequently asked questions
- Basic application support information

🛠️ Tech Stack

Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Lucide React Icons
- jsPDF
- jspdf-autotable

Backend

- Node.js
- Express.js
- REST API
- JSON Web Token (JWT)

Database

- MongoDB Atlas
- Mongoose

Tools & Deployment

- Git
- GitHub
- Visual Studio Code
- Vercel (Frontend Hosting)
- Render (Backend Hosting)
- Postman (API testing, if used)

📁 Project Structure

Expense-tracker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Analytics.jsx
│   │   ├── Budget.jsx
│   │   ├── Help&Support.jsx
│   │   ├── Profile.jsx
│   │   ├── Reports.jsx
│   │   ├── Settings.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Transactions.jsx
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── App.css
│   └── ...
│
├── server/
│   ├── server.js
│   ├── Expense.js
│   └── package.json
│
├── package.json
└── README.md

⚙️ Run Locally

1. Clone the repository

git clone https://github.com/divyanshukumar292005/Expense-tracker.git

cd Expense-tracker

2. Install frontend dependencies

npm install

3. Configure the backend

Open the server directory:

cd server
npm install

Create a ".env" file inside the "server" directory:

MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_private_secret

Replace the placeholder values with your own configuration.

Important: Never upload your ".env" file, database credentials, or JWT secret to GitHub.

4. Start the backend

From the server directory:

node server.js

5. Start the frontend

Open a separate terminal in the project root:

npm run dev

Open the local URL displayed by Vite in your browser.

🔌 Expense API Endpoints

Method| Endpoint| Description
GET| "/api/expenses"| Retrieve expenses
POST| "/api/expenses"| Add a new expense
PUT| "/api/expenses/:id"| Update an expense
DELETE| "/api/expenses/:id"| Delete an expense

These endpoints support the application's expense management operations.

🔒 Security

- JWT-based authentication
- Environment variables for sensitive configuration
- Protected access to authenticated application features

🎯 Project Goals

The main goal of ExpenseFlow was to gain practical experience in full-stack web development by building a real-world application.

Through this project, I practised:

- Building reusable React components
- Managing application state
- Developing REST APIs
- Connecting frontend and backend
- Working with MongoDB Atlas
- Implementing JWT authentication
- Deploying full-stack applications
- Managing code using Git and GitHub

👨‍💻 Author

Divyanshu Kumar

- GitHub: "@divyanshukumar292005" (https://github.com/divyanshukumar292005)
- Project: "ExpenseFlow" (https://github.com/divyanshukumar292005/Expense-tracker)

---

⭐ If you find this project useful, feel free to explore the repository!
