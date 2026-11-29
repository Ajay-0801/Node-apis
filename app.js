const express = require("express");
const Healthcontroller = require("./Controllers/Healthcontroller.js");
const TestController = require("./Controllers/TestController.js");

const app = express();
app.set("view engine", "ejs");
app.set("views", "./Views");

const PORT = process.env.PORT || 2001;

app.use(Healthcontroller);
app.use("/hello", TestController);

app.listen(PORT, (req, res) => {
	console.log("App is running on port 2001");
});
