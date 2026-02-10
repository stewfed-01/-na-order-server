import { Router } from "express";
import ContactUserController from "../controller/contact.user.controller.js";

const contactUserRouter = Router();

contactUserRouter.post("/", ContactUserController.createEnquiry);
contactUserRouter.post("/quote", ContactUserController.createQuoteRequest);

export default contactUserRouter;
