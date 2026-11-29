const express = require("express");
const path = require("path");

const router = express.Router();

const TestController = router.get("/Test", (req, res) => {
	res.sendFile(path.join(__dirname, "../Views/index.html"));
});

module.exports = TestController;
