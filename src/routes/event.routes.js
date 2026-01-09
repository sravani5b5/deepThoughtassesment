






const express = require("express");
const controller = require("../controllers/event.controller");

const router = express.Router();

router.get("/:id", controller.getEventById);
router.get("/", controller.getEvents);
router.post("/", controller.createEvent);
router.put("/:id", controller.updateEvent);
router.delete("/:id", controller.deleteEvent);

module.exports = router;