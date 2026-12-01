import { NextFunction, Request, Response } from "express"
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/env";

const auth = (...roles: string[]) => {
     return (req: Request, res: Response, next: NextFunction) => {
          try{
               const token = req?.headers?.authorization;
               if(!token) {
                    return res.status(401).json({
                         success: false,
                         message: "missing/invalid token"
                    })
               }

               const decoded = jwt?.verify(token, config?.JWT_SECRET as string) as JwtPayload;
               req.user = decoded;

               if(roles.length && !roles.includes(decoded?.role)) {
                    return res.status(403).json({
                         success: false,
                         message: "caller is not an organizer"
                    })
               };

               next();
          }catch(err: any) {
               console.error("Auth error:", err);

               res.status(500).json({
                    success: false,
                    message: err?.message
               })
          }
     }
}

export default auth;
