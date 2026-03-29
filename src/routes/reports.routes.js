import express from "express"

import {
  createReport,
  getReports,
  getReportsMap,
  getMyReports,
  getDistrictStats,
  getCriticalZones
} from "../controllers/reports.controller.js"

import { authMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

/*
============================
CREATE REPORT
POST /reports
(protégé)
============================
*/

router.post(
  "/",
  authMiddleware,
  createReport
)

/*
============================
GET MY REPORTS
GET /reports/my
(protégé)
============================
*/

router.get(
  "/my",
  authMiddleware,
  getMyReports
)

/*
============================
MAP REPORTS
GET /reports/map
(public)
============================
*/

router.get(
  "/map",
  getReportsMap
)

/*
============================
STATS BY DISTRICT
GET /reports/stats/districts
(public)
============================
*/

router.get(
  "/stats/districts",
  getDistrictStats
)

/*
============================
CRITICAL ZONES
GET /reports/zones/critical
(public)
============================
*/

router.get(
  "/zones/critical",
  getCriticalZones
)

/*
============================
GET ALL REPORTS
GET /reports
(public)
============================
*/

router.get(
  "/",
  getReports
)

export default router