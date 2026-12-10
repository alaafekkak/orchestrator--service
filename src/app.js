const express = require("express");

const app = express();
const orchestratorRoutes = require("./routes/orchestrator.routes");

app.use(express.json());
app.use(orchestratorRoutes);

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "orchestrator-service"
    });
});

module.exports = app;