import { Router } from "express";
import contactUserRouter from "../user/router/contact.user.routes.js";
import contactAdminRouter from "../admin/router/contact.admin.routes.js";
import AuthMiddleware from "../../../middleware/authMiddleware.js";
const contactRouter = Router();
contactRouter.use("/user", contactUserRouter);
contactRouter.use("/admin", AuthMiddleware.authenticationToken, AuthMiddleware.isAdmin, contactAdminRouter);
export default contactRouter;
