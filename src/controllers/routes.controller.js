// src/routes/driver.routes.js
import { Router } from "express";
import {
  sendDriverOtp,
  verifyDriverOtp,
} from "../controllers/driver.controller.js";

const router = Router();

// Auth routes for driver mobile app
router.post("/auth/send-otp", sendDriverOtp);
router.post("/auth/verify-otp", verifyDriverOtp);

// later we will add:
//   router.get("/trips", driverTrips);
//   router.get("/trips/:id", driverTripDetails);

export default router;
