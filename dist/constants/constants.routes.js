import { Router } from "express";
const constant_routes = Router();
constant_routes.get("/", (_req, res) => {
    res.send("Server is running");
});
constant_routes.get("/health", (_req, res) => {
    res.send("Server is running healthy");
});
export default constant_routes;
