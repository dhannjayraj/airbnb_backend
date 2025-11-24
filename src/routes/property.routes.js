import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { createProperty, getAllProperties } from "../controller/property.controller.js";

const router = express.Router();

router.post("/", protect, createProperty);
router.get("/", getAllProperties);

export default router;
