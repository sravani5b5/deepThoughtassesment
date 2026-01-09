const express = require("express");

const eventRoutes = require("./routes/event.routes");

const app = express();
app.use(express.json());

app.use("/api/v3/app/events", eventRoutes);

module.exports = app;