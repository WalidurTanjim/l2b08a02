import express from "express";
import { authControllers } from "./auth.controller";

const router = express.Router();

router.post(`/auth/signup`, authControllers?.signup); 
router.post(`/auth/login`, authControllers?.login); 

export const authRoute = router;
