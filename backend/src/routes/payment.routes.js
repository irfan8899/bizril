import express from "express";
import {
  createPayment,
  midtransWebhook,
  getAllPayments
} from "../controllers/payment.controller.js";

const router = express.Router();

router.post("/create", createPayment);
router.post("/webhook", midtransWebhook);
router.get("/", getAllPayments);

export default router;