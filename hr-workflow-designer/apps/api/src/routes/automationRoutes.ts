import { Router } from "express";
import { automationController } from "../controllers/automationController.js";

const automationRouter = Router();
automationRouter.get("/", automationController.list);

export default automationRouter;