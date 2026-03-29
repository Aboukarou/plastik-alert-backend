import express from "express"

import {
  register,
  login,
  me,
  changePassword
} from "../controllers/auth.controller.js"

import { authMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

/*
================================
AUTHENTIFICATION
================================
*/

router.post("/register", register)
router.post("/login", login)

/*
================================
USER PROFILE
================================
*/

router.get("/me", authMiddleware, me)

/*
================================
SECURITY
================================
*/

router.post(
  "/change-password",
  authMiddleware,
  changePassword
)

export default router