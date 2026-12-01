import express from "express";
import { authControllers } from "./auth.controller";

const router = express.Router();

router.post(`/auth/signup`, authControllers?.signup); 

export const authRoute = router;
