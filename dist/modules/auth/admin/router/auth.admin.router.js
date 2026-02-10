import { Router } from "express";
import AuthAdminController from "../controller/auth.admin.controller.js";
const authAdminRouter = Router();
authAdminRouter.post("/admin/login", AuthAdminController.adminLogin);
export default authAdminRouter;
