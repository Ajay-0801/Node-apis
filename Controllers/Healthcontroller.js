const express = require("express");

const router = express.Router();

const Healthcontroller = router.get("/health", (req, res) => {
	res.status(200).json({
		Message: "Everything is working fine",
	});
});

module.exports = Healthcontroller;
