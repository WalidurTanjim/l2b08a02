"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authControllers = void 0;
const auth_service_1 = require("./auth.service");
// signup
const signup = async (req, res) => {
    try {
        const result = await auth_service_1.authServices?.signup(req?.body);
        // console.log("Result from auth ctrl:", result);
        const { password, ...rest } = result?.rows[0];
        if (result?.rows.length > 0) {
            res.status(201).json({
                success: true,
                message: "User registered successfully",
                data: rest
            });
        }
    }
    catch (err) {
        console.error("Signup error:", err);
        res.status(500).json({
            success: false,
            message: err?.message
        });
    }
};
// login
const login = async (req, res) => {
    try {
        const result = await auth_service_1.authServices?.login(req?.body);
        // console.log("Result from auth ctrl:", result);
        if (result === null) {
            return res.status(401).json({
                success: false,
                message: "Invalid email & password"
            });
        }
        if (result === false) {
            return res.status(401).json({
                success: false,
                message: "Invalid email & password"
            });
        }
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });
    }
    catch (err) {
        console.error("Login error:", err);
        res.status(500).json({
            success: false,
            message: err?.message
        });
    }
};
exports.authControllers = {
    signup,
    login,
};
