import express from "express";
import { register, login } from "../Controller/authController.js";
import { verifyToken } from "../authMiddleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", verifyToken, (req, res) => {
  res.json({ message: `Welcome ${req.user.email} to the dashboard` });
});


// router.get("/hello", (req, res) => {
//   res.send("Hello EndPoint is Called ");
// });



router.post("/register", register);
router.post("/login", login);

export default router;