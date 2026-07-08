import express from "express";
import { EditUserProfile } from "../controller/user.controller.js";
import { AuthProtect } from "../middleware/auth.middleware.js";
import { uploadPhoto } from "../middleware/upload.middleware.js";

const router = express.Router();

router.put(
  "/edit-profile",
  AuthProtect,
  uploadPhoto.single("photo"),
  EditUserProfile,
);

export default router;
