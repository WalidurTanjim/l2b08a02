import express, { Request, Response } from "express";

const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded());

// base route (for check)
app.get("/", (req: Request, res: Response) => {
     res.send("Hello PH_L2B8A2")
})

// 404 not found route
app.use((req: Request, res: Response) => {
     res.status(404).json({
          success: false,
          message: `Route not found: ${req.method} ${req.originalUrl}`
     })
})

export default app;
