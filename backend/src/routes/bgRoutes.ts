import express from "express";
import multer from "multer";
import { removeBackground } from "../services/bgService";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/remove", upload.single("image"), removeBackground);

export default router;
