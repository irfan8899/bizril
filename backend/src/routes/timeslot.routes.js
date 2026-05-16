import express from "express";
import { 
  getAvailableTimeSlots,
  checkSlotAvailability 
} from "../controllers/timeslot.controller.js";

const router = express.Router();

// GET /api/timeslots/available?unitId=&bookingDate=
router.get("/available", getAvailableTimeSlots);

// GET /api/timeslots/check?unitId=&date=&slotId=
router.get("/check", checkSlotAvailability);

export default router;