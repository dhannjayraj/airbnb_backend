import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { createBooking } from "../controller/booking.controller.js";

const router = express.Router();

router.post("/", protect, createBooking);

export default router;
