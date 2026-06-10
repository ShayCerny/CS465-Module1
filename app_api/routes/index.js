const express = require("express");
const router = express.Router();

const tripsController = require("../controllers/trips");

router
	.route("/trips")
	.get(tripsController.triplist) // GET Method routes triplist
	.post(tripsController.tripsAddTrip); // POST Method adds a Trip

// GET Method routes tripsFindByCode - requires parameter
router.route("/trips/:tripCode").get(tripsController.tripsFindByCode).put(tripsController.tripsUpdateTrip);

module.exports = router;
