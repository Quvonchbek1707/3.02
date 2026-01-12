import { Router } from "express";

const router = Router()

router
    .get("/api/files", fileController.getAllFiles)
    .get("/api/files/:id", fileController.getFileById)
    .post("/api/files", vailadion.file, fileController.createFile)
    .put("/api/files/:id", validation.title, fileController.updateFile)
    .delete("/api/files/:id", fileController.deleteFile)

export default router