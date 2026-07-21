import express from "express";
import dotenv from "dotenv";
import { connectMongo } from "./config/dbConnection.js";
import contactRouter from "./modules/contact/router/contact.router.js";
import authAdminRouter from "./modules/auth/admin/router/auth.admin.router.js";
import constant_routes from "./constants/constants.routes.js";
import cors from "cors";
dotenv.config();
const app = express();
async function startServer() {
    try {
        await connectMongo();
        app.use(cors({
            origin: [
                "http://localhost:3000",
                "https://naorder.in",
                "https://www.naorder.in",
            ],
            methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
            credentials: true,
        }));
        app.use(express.json());
        app.use(constant_routes);
        app.use("/api/auth", authAdminRouter);
        app.use("/api/contact", contactRouter);
        const PORT = process.env.PORT || 8001;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (err) {
        console.error("Server failed to start:", err);
        process.exit(1); // exit if DB fails
    }
}
// Call the async startup function
startServer();
