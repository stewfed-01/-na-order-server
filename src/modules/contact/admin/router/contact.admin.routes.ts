import { Router } from "express";
import ContactAdminController from "../controller/contact.admin.controller.js";



const contactAdminRouter = Router();


contactAdminRouter.get("/contact/requests", ContactAdminController.listContact);
contactAdminRouter.get("/quote/requests", ContactAdminController.listQuote);
contactAdminRouter.get("/quote/request/:id", ContactAdminController.viewQuote)
//Common Both Contact Or Quote
contactAdminRouter.delete("/delete/:id", ContactAdminController.removeRequest);

export default contactAdminRouter
