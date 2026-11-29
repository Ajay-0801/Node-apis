const express = require("express");
const Healthcontroller = require("./Controllers/Healthcontroller.js");

const app = express();

const PORT = process.env.PORT || 2001;

app.use(Healthcontroller);

app.listen(PORT, (req, res) => {
	console.log("App is running on port 2001");
});
