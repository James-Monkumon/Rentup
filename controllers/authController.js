import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import {
    readUsers,
    saveUsers
} from "../utils/users.js";

dotenv.config();


export async function registerUser(req, res) {

    const { username, email, password } = req.body;

    // Validate input
    if (
        !username?.trim() ||
        !email?.trim() ||
        !password?.trim()
    ) {
        return res.status(400).send(
            "Username, email and password are required."
        );
    }

    const users = readUsers();

    const existingUser = users.find(
        user =>
            user.email?.toLowerCase() ===
                email.trim().toLowerCase() ||
            user.username?.toLowerCase() ===
                username.trim().toLowerCase()
    );

    if (existingUser) {
        return res.status(409).send(
            "Email or username already exists."
        );
    }

    const hashedPassword = await bcrypt.hash(
        password.trim(),
        10
    );

    const newUser = {
        id: Date.now(),
        username: username.trim(),
        email: email.trim(),
        password: hashedPassword,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    saveUsers(users);

    return res.status(201).json({
        message: "User registered successfully.",
        user: {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email
        }
    });
}



export async function login(req, res) {

    const { email, username, password } = req.body;

    // Validate input
    if (
        (!email?.trim() && !username?.trim()) ||
        !password?.trim()
    ) {
        return res.status(400).send(
            "Email or username and password are required."
        );
    }

    const users = readUsers();

    // Find user
    const user = users.find(
        user =>
            user.email?.toLowerCase() ===
                email?.trim().toLowerCase() ||
            user.username?.toLowerCase() ===
                username?.trim().toLowerCase()
    );

    if (!user) {
        return res.status(401).send(
            "Invalid credentials."
        );
    }

    // Verify password
    const isPasswordCorrect = await bcrypt.compare(
        password.trim(),
        user.password
    );

    if (!isPasswordCorrect) {
        return res.status(401).send(
            "Invalid credentials."
        );
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).send(
            "JWT_SECRET is not configured."
        );
    }

    // Generate JWT
    const token = jwt.sign(
        {
            userId: user.id,
            username: user.username
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    return res.status(200).json({
        message: "Login successful.",
        token
    });
}