import { Request, Response } from "express";
import { authServices } from "./auth.service";

// signup
const signup = async(req: Request, res: Response) => {
     try{
          const result = await authServices?.signup(req?.body);
          // console.log("Result from auth ctrl:", result);

          const { password, ...rest} = result?.rows[0];

          if(result?.rows.length > 0) {
               res.status(201).json({
                    success: true,
                    message: "User registered successfully",
                    data: rest
               })
          }

     }catch(err: any) {
          console.error("Signup error:", err);

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

// login
const login = async(req: Request, res: Response) => {
     try{
          const result = await authServices?.login(req?.body);
          // console.log("Result from auth ctrl:", result);

          if(result === null) {
               return res.status(404).json({
                    success: false,
                    message: "Wrong email address. Try again"
               })
          }

          if(result === false) {
               return res.status(404).json({
                    success: false,
                    message: "Wrong password. Try again"
               })
          }

          res.status(200).json({
               success: true,
               message: "Login successful",
               data: result
          })
     }catch(err: any) {
          console.error("Login error:", err);

          res.status(500).json({
               success: false,
               message: err?.message
          })
     }
}

export const authControllers = {
     signup,
     login,
}
