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

export const authControllers = {
     signup,
}
