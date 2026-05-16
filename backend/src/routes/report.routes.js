import express from "express";

import {
  getDashboardStats,
  getTransactionReport,
  exportTransactionExcel
} from "../controllers/report.controller.js";

import { verifyToken } from "../middlewares/verifyToken.js";
import { isAdminOps } from "../middlewares/isAdminOps.js";

const router = express.Router();

router.get("/dashboard", verifyToken, isAdminOps, getDashboardStats);

router.get("/transactions", verifyToken, isAdminOps, getTransactionReport);

router.get("/export/excel", verifyToken, isAdminOps, exportTransactionExcel);

export default router;
