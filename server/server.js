const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

const User = require("./user");
const Expense = require("./Expense");

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("ExpenseFlow Backend is running!");
});

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.error("MongoDB Error:", error.message);
    });

// REGISTER API
app.post("/api/register", async(req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters",
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: normalizedEmail,
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = new User({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration successful",
        });
    } catch (error) {
        console.error("Registration Error:", error);

        res.status(500).json({
            message: "Registration failed",
        });
    }
});

// LOGIN API
app.post("/api/login", async(req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim(),
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }
        console.log("JWT_SECRET loaded:", Boolean(process.env.JWT_SECRET));
        const token = jwt.sign({ userId: user._id },
            process.env.JWT_SECRET, { expiresIn: "7d" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
            message: "Login failed",
        });
    }
});

// AUTHENTICATION MIDDLEWARE
const authenticateUser = async(req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required",
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.userId).select("_id");

        if (!user) {
            return res.status(401).json({
                message: "User not found",
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
};

// FETCH USER EXPENSES
app.get("/api/expenses", authenticateUser, async(req, res) => {
    try {
        const expenses = await Expense.find({
            userId: req.user._id,
        }).sort({ date: -1 });

        res.json(expenses);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ADD EXPENSE
app.post("/api/expenses", authenticateUser, async(req, res) => {
    try {
        const { title, amount, category, date } = req.body;

        if (!title ||
            amount === undefined ||
            Number(amount) < 0 ||
            !category ||
            !date
        ) {
            return res.status(400).json({
                message: "Please provide valid expense details",
            });
        }

        const newExpense = new Expense({
            title,
            amount: Number(amount),
            category,
            date,
            userId: req.user._id,
        });

        const savedExpense = await newExpense.save();

        res.status(201).json(savedExpense);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// UPDATE EXPENSE
app.put("/api/expenses/:id", authenticateUser, async(req, res) => {
    try {
        const { title, amount, category, date } = req.body;

        const updatedExpense = await Expense.findOneAndUpdate({
            _id: req.params.id,
            userId: req.user._id,
        }, {
            title,
            amount: Number(amount),
            category,
            date,
        }, {
            new: true,
            runValidators: true,
        });

        if (!updatedExpense) {
            return res.status(404).json({
                message: "Expense not found",
            });
        }

        res.json(updatedExpense);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// DELETE EXPENSE
app.delete("/api/expenses/:id", authenticateUser, async(req, res) => {
    try {
        const deletedExpense = await Expense.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!deletedExpense) {
            return res.status(404).json({
                message: "Expense not found",
            });
        }

        res.json({
            message: "Expense deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});