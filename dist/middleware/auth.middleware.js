"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = __importDefault(require("../config/env"));
const auth = (...roles) => {
    return (req, res, next) => {
        try {
            const token = req?.headers?.authorization;
            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "missing/invalid token"
                });
            }
            const decoded = jsonwebtoken_1.default?.verify(token, env_1.default?.JWT_SECRET);
            req.user = decoded;
            if (roles.length && !roles.includes(decoded?.role)) {
                return res.status(403).json({
                    success: false,
                    message: "caller is not an organizer"
                });
            }
            ;
            next();
        }
        catch (err) {
            console.error("Auth error:", err);
            res.status(500).json({
                success: false,
                message: err?.message
            });
        }
    };
};
exports.default = auth;
