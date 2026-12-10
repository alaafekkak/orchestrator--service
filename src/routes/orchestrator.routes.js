const express = require("express");
const { crearEjecucion } = require("../controllers/orchestrator.controller");

const router = express.Router();

router.post("/executions", crearEjecucion);

module.exports = router;