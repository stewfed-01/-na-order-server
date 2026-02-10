
import { Request, Response, Router } from "express";

const constant_routes = Router();

constant_routes.get("/", (_req: Request, res: Response) => {
  res.send("Server is running");
});

constant_routes.get("/health", (_req: Request, res: Response) => {
  res.send("Server is running healthy");
});

export default constant_routes;