
const express = require("express");
const router = express.Router();

const {
    getHubs,
    updateHub
} = require("../controllers/hubController");

const { authGuard, authorize } = require("../middleware/authMiddleware");

router.get("/", getHubs);
router.patch("/:id", authGuard, authorize("agent"), updateHub);

module.exports = router;
