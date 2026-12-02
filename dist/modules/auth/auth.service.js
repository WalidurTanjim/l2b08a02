"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authServices = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../../config/db");
const env_1 = __importDefault(require("../../config/env"));
// signup
const signup = async (payload) => {
    const { name, email, password, role } = payload;
    // hash password 
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const result = await db_1.pool.query(`INSERT INTO users(name, email, password, role) VALUES($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, role]);
    // console.log("Result from auth srv:", result);
    return result;
};
// login
const login = async (payload) => {
    const { email, password } = payload;
    const result = await db_1.pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
    if (!result?.rows[0]) {
        return null;
    }
    const user = result?.rows[0];
    const matchedPassword = await bcryptjs_1.default.compare(password, user?.password);
    if (!matchedPassword) {
        return false;
    }
    // console.log("Result from auth srv:", result);
    const secret = env_1.default?.JWT_EXPIRES_IN;
    const token = jsonwebtoken_1.default.sign({ id: user?.id, role: user?.role }, env_1.default?.JWT_SECRET, { expiresIn: "7d" });
    const { password: loginPassword, created_at, updated_at, ...safeUser } = user;
    return { token, user: safeUser };
};
exports.authServices = {
    signup,
    login,
};
