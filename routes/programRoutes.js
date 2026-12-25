const express = require("express");

const {
  createProgram,
  getPrograms,
  getProgram
} = require("../controllers/programController");

const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("company_admin"),
  createProgram
);

router.get("/", getPrograms);

router.get("/:id", getProgram);

module.exports = router;