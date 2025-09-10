const express = require("express");
const { simpleLogger, log } = require("../logging-middleware");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.use(express.json()); 
app.use(simpleLogger); 

app.post("/logs", async (req, res) => {
  const { stack, level, package: pkg, message } = req.body;
  await log(stack, level, pkg, message);
  res.status(200).json({
    logID: uuidv4(),
    message: "log created successfully"
  });
});

app.get("/", (req, res) => {
  log("backend", "info", "controller", "Home page accessed");
  res.send("Hello world!");
});

app.listen(3000, ()=> {
  console.log("Server is running on port 3000");
});
