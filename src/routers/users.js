import { Router } from "express";

const router  = Router();

router
    .post("/api/register", userController.register)
    .post("/api/login", userController.login)
    .get("/api/users", userController.getAllUsers)


export default router