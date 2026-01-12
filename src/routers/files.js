import { Router } from "express";

const router = Router()

router
    .get("/api/files", fileController.getAllFiles)
    .get("/api/files/:id", fileController.getFileById)
    .get("/api/files/:user_id", fileController.getFileByUser)
    .post("/api/files", vailadion.file, fileController.createFile)
    .put("/api/files/:id", validation.title, fileController.updateFile)
    .delete("/api/files/:id", fileController.deleteFile)
    .delete("/api/files/del/:user_id", fileController.deleteUserData)

export default router